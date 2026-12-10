import { K8sResourceKind } from '@openshift-console/dynamic-plugin-sdk';
import { Record } from '../../../api/ipfix';
import { Filter, FilterCompare, Filters } from '../../../model/filters';
import { NodeData } from '../../../model/topology';
import { getPort } from '../../../utils/port';
import { HealthItem, HealthStat, HealthSuperKind } from '../../health/health-helper';

export type FlowCaptureOutput = 'flows' | 'packets' | 'metrics';
export type FlowCaptureFeature =
  | 'PacketDrop'
  | 'DNSTracking'
  | 'FlowRTT'
  | 'NetworkEvents'
  | 'PacketTranslation'
  | 'UDNMapping'
  | 'IPSec'
  | 'TLSTracking'
  | 'SecondaryNetworks';

export type FlowCaptureFilter = {
  direction?: string;
  cidr?: string;
  protocol?: string;
  sourcePort?: number;
  destPort?: number;
  port?: number;
  sourcePortRange?: string;
  sourcePorts?: string;
  destPortRange?: string;
  destPorts?: string;
  portRange?: string;
  ports?: string;
  icmpType?: number;
  icmpCode?: number;
  peerIP?: string;
  peerCIDR?: string;
  action?: string;
  tcpFlags?: string;
  pktDrops?: boolean;
  sampling?: number;
};

export type FlowCaptureResource = K8sResourceKind & {
  spec?: {
    outputType?: FlowCaptureOutput;
    maxTime?: string;
    maxBytes?: number;
    sampling?: number;
    features?: FlowCaptureFeature[];
    filters?: FlowCaptureFilter[];
    queries?: string[];
    subnetLabels?: { autoDetect?: boolean };
    tlsPlaintext?: {
      minBytes?: number;
      previewBytes?: number;
      processAllowlist?: string[];
    };
    interfaces?: string[];
    excludeInterfaces?: string[];
    nodeSelector?: { [key: string]: string };
    [key: string]: unknown;
  };
};

const value = (record: Record, key: keyof Record['fields']): string | undefined => {
  const v = record.fields[key] ?? record.labels[key];
  return v === undefined || v === null ? undefined : String(v);
};

const cleanFilterValue = (input: string): string => {
  const value = input.trim();
  return value.length > 1 && value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
};

const normalizeDirection = (direction?: string): 'Ingress' | 'Egress' | undefined => {
  switch (String(direction || '').toLowerCase()) {
    case '0':
    case 'ingress':
      return 'Ingress';
    case '1':
    case 'egress':
      return 'Egress';
    default:
      return undefined;
  }
};

const normalizeProtocol = (protocol: string): string => {
  const cleaned = cleanFilterValue(protocol);
  const names: { [key: string]: string } = { '1': 'ICMP', '6': 'TCP', '17': 'UDP', '58': 'ICMPv6' };
  return names[cleaned] || cleaned;
};

const normalizeAddress = (address: string): string | undefined => {
  const cleaned = cleanFilterValue(address);
  if (!cleaned || cleaned.includes('-')) return undefined;
  if (cleaned.includes('/')) return cleaned;
  return `${cleaned}/${cleaned.includes(':') ? 128 : 32}`;
};

const hasUnrepresentableAddress = (filters: Filters): boolean =>
  filters.list.some(
    filter =>
      ['address', 'src_address', 'dst_address'].includes(filter.def.id) &&
      filter.compare === FilterCompare.equal &&
      filter.values.some(value => !value.disabled && normalizeAddress(value.v) === undefined)
  );

const flowlogsQueryOperators = (expression: string): string => {
  let result = '';
  let quoted = false;
  let escaped = false;
  for (const character of expression) {
    if (character === '"' && !escaped) quoted = !quoted;
    if (!quoted && character === '|') {
      result += ' OR ';
    } else if (!quoted && character === '&') {
      result += ' AND ';
    } else {
      result += character;
    }
    escaped = character === '\\' && !escaped;
    if (character !== '\\') escaped = false;
  }
  return result;
};

const flowlogsPipelineExpression = (expression: string): string => {
  const normalized = flowlogsQueryOperators(expression);
  return normalized.replace(
    /([A-Za-z_][A-Za-z0-9_]*)(!~|!=|>=|=|~)(\"[^\"]*\"|[^()\s]+)/g,
    (_match, field: string, operator: string, rawValue: string) => {
      const flpOperator = operator === '~' ? '=~' : operator;
      const value = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(rawValue)
        ? rawValue
        : rawValue.startsWith('"')
          ? rawValue
          : JSON.stringify(rawValue);
      return `${field}${flpOperator}${value}`;
    }
  );
};

const addressQueryFields: { [key: string]: string[] } = {
  address: ['SrcAddr', 'DstAddr'],
  src_address: ['SrcAddr'],
  dst_address: ['DstAddr']
};

const addressRegex = (value: string): string | undefined => {
  const address = normalizeAddress(value);
  if (!address) return undefined;
  const [ip, prefix] = address.split('/');
  const prefixLength = Number(prefix);
  if (ip.includes(':')) {
    if (prefixLength < 0 || prefixLength > 128) return undefined;
    const groups = ip.split('::');
    const left = groups[0] ? groups[0].split(':') : [];
    const right = groups[1] ? groups[1].split(':') : [];
    const expanded = [...left, ...Array(8 - left.length - right.length).fill('0'), ...right];
    const fullGroups = Math.floor(prefixLength / 16);
    const partialBits = prefixLength % 16;
    const constrainedGroups = fullGroups + (partialBits > 0 ? 1 : 0);
    const fixed = expanded.slice(0, constrainedGroups).map(group => group.padStart(4, '0').toLowerCase());
    const fixedPattern = (group: string) => {
      const significant = group.replace(/^0+/, '');
      return significant ? `0{0,${4 - significant.length}}${significant}` : '0{1,4}';
    };
    const partialPattern = (group: string, bits: number) => {
      const nibbles = Math.floor(bits / 4);
      const remainingBits = bits % 4;
      const prefix = group.slice(0, nibbles);
      const allowedDigits = remainingBits
        ? Array.from({ length: 16 }, (_, digit) => digit)
            .filter(
              digit => digit >> (4 - remainingBits) === Number.parseInt(group[nibbles], 16) >> (4 - remainingBits)
            )
            .map(digit => digit.toString(16))
        : Array.from({ length: 16 }, (_, digit) => digit.toString(16));
      const digitPattern = allowedDigits.length === 16 ? '[0-9a-f]' : `[${allowedDigits.join('')}]`;
      const alternatives = Array.from({ length: 4 }, (_, length) => {
        const padding = 4 - length;
        if (padding > nibbles) {
          return prefix.split('').every(nibble => nibble === '0') && allowedDigits.includes('0')
            ? `[0-9a-f]{${length}}`
            : undefined;
        }
        if (padding === nibbles && !prefix.split('').every(nibble => nibble === '0')) return undefined;
        const required = prefix.slice(padding);
        return `${required}${digitPattern}[0-9a-f]{${length - required.length - 1}}`;
      }).filter((pattern): pattern is string => Boolean(pattern));
      return alternatives.length === 1 ? alternatives[0] : `(?:${alternatives.join('|')})`;
    };
    const fixedPatterns = fixed.map((group, index) =>
      index === fullGroups && partialBits > 0 ? partialPattern(group, partialBits) : fixedPattern(group)
    );
    const anyGroup = '[0-9a-f]{1,4}';
    const patterns = Array.from({ length: 8 }, (_, index) => fixedPatterns[index] || anyGroup);
    const alternatives = [`^${patterns.join(':')}$`];
    for (let start = 0; start < 8; start++) {
      for (let end = start; end < 8; end++) {
        const compressedFixed = fixed.slice(start, Math.min(end + 1, constrainedGroups));
        const partialIsCompressed = partialBits > 0 && start <= fullGroups && fullGroups <= end;
        const fixedZeroes = compressedFixed.every((group, index) => {
          const absoluteIndex = start + index;
          if (group === '0000') return true;
          if (partialIsCompressed && absoluteIndex === fullGroups) {
            const mask = 0xffff << (16 - partialBits);
            return (Number.parseInt(group, 16) & mask) === 0;
          }
          return false;
        });
        if (!fixedZeroes) continue;
        const before = patterns.slice(0, start).join(':');
        const after = patterns.slice(end + 1).join(':');
        alternatives.push(`^${before}::${after}$`);
      }
    }
    return `(?:${alternatives.join('|')})`;
  }
  const octets = ip.split('.').map(Number);
  if (octets.length !== 4 || octets.some(octet => Number.isNaN(octet))) return undefined;
  const fixedOctets = Math.floor(prefixLength / 8);
  const remainder = prefixLength % 8;
  const escape = (input: string) => input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const values = (from: number, to: number) =>
    `(?:${Array.from({ length: to - from + 1 }, (_, i) => from + i).join('|')})`;
  const fixed = octets.slice(0, fixedOctets).map(String);
  if (remainder === 0) {
    if (fixedOctets === 4) return `^${octets.map(String).map(escape).join('\\.')}$`;
    const prefixText = fixed.length ? `${fixed.map(escape).join('\\.')}\\.` : '';
    return `^${prefixText}${values(0, 255)}(?:\\.[0-9]{1,3}){${3 - fixedOctets}}$`;
  }
  const networkOctet = octets[fixedOctets] & (0xff << (8 - remainder));
  const rangeEnd = networkOctet + (1 << (8 - remainder)) - 1;
  const prefixText = [...fixed.map(escape), values(networkOctet, rangeEnd)].join('\\.');
  return `^${prefixText}(?:\\.[0-9]{1,3}){${3 - fixedOctets}}$`;
};

const filterQueryExpression = (filter: Filter): string | undefined => {
  const values = filter.values.filter(value => !value.disabled);
  if (values.length === 0) return undefined;

  const expressions = values.map(value => {
    const fields = addressQueryFields[filter.def.id];
    const regex = fields && filter.compare === FilterCompare.equal && addressRegex(value.v);
    if (regex) {
      return `(${fields.map(field => `${field}=~${JSON.stringify(regex)}`).join(' OR ')})`;
    }
    const expression = flowlogsPipelineExpression(filter.def.encoder([value], filter.compare, false));
    return expression.includes(' OR ') || expression.includes(' AND ') ? `(${expression})` : expression;
  });
  const joiner = [FilterCompare.notEqual, FilterCompare.notMatch].includes(filter.compare) ? ' AND ' : ' OR ';
  return expressions.join(joiner);
};

const agentFilterIds = new Set([
  'address',
  'src_address',
  'dst_address',
  'protocol',
  'direction',
  'port',
  'src_port',
  'dst_port',
  'icmp_type',
  'icmp_code',
  'tcp_flags'
]);

const agentRuleKey = (id: string): string | undefined => {
  const keys: { [key: string]: string } = {
    address: 'cidr',
    src_address: 'cidr',
    dst_address: 'cidr',
    protocol: 'protocol',
    direction: 'direction',
    port: 'port',
    src_port: 'sourcePort',
    dst_port: 'destPort',
    icmp_type: 'icmpType',
    icmp_code: 'icmpCode',
    tcp_flags: 'tcpFlags'
  };
  return keys[id];
};

const hasConflictingAgentRules = (filters: Filters): boolean => {
  const keys = new Set<string>();
  return filters.list
    .filter(filter => filter.compare === FilterCompare.equal && agentFilterIds.has(filter.def.id))
    .some(filter => {
      const key = agentRuleKey(filter.def.id);
      const values = filter.values.filter(value => !value.disabled);
      if (!key || values.length !== 1 || keys.has(key)) return true;
      keys.add(key);
      return false;
    });
};

const hasMixedAgentAndPipelineFilters = (filters: Filters): boolean => {
  const enabled = filters.list.filter(filter => filter.values.some(value => !value.disabled));
  return (
    enabled.some(filter => filter.compare === FilterCompare.equal && agentFilterIds.has(filter.def.id)) &&
    enabled.some(filter => filter.compare !== FilterCompare.equal || !agentFilterIds.has(filter.def.id))
  );
};

const hasUnsafeAgentAlternatives = (filters: Filters): boolean => {
  const agentFilters = filters.list.filter(
    filter => filter.compare === FilterCompare.equal && agentFilterIds.has(filter.def.id)
  );
  return (
    agentFilters.length > 1 || agentFilters.some(filter => filter.values.filter(value => !value.disabled).length > 1)
  );
};

/** Converts active console filters to a Flowlogs-Pipeline keep-entry query. */
export const queryFromFilters = (filters: Filters, includeAgentFilters = false): string | undefined => {
  const allExpressions = filters.list.map(filterQueryExpression).filter((query): query is string => Boolean(query));
  const agentExpressions = filters.list
    .filter(filter => filter.compare !== FilterCompare.equal || !agentFilterIds.has(filter.def.id))
    .map(filterQueryExpression)
    .filter((query): query is string => Boolean(query));
  // For match:any, retaining the complete expression is required when an
  // agent-side clause is mixed with a pipeline-side clause.
  const expressions =
    includeAgentFilters || filters.match === 'any' || (filters.match === 'all' && hasConflictingAgentRules(filters))
      ? allExpressions
      : agentExpressions;
  if (expressions.length === 0) return undefined;
  return expressions.length === 1
    ? expressions[0]
    : `(${expressions.join(filters.match === 'any' ? ' OR ' : ' AND ')})`;
};

const uniqueHosts = (hosts: Array<string | undefined>): string[] => [
  ...new Set(hosts.filter((host): host is string => Boolean(host)))
];

const addNodeSelector = (capture: FlowCaptureResource, hosts: Array<string | undefined>) => {
  const uniqueHostValues = uniqueHosts(hosts);
  if (uniqueHostValues.length === 1) {
    capture.spec = {
      ...capture.spec,
      nodeSelector: { 'kubernetes.io/hostname': uniqueHostValues[0] }
    };
  }
};

const addTopologyPeer = (filters: FlowCaptureFilter[], peer: NodeData['peer'] | undefined, direction?: string) => {
  if (peer?.addr) {
    const address = normalizeAddress(peer.addr);
    if (address)
      filters.push({
        cidr: address,
        ...(normalizeDirection(direction) ? { direction: normalizeDirection(direction) } : {})
      });
  }
};

const mergeConjunctiveCaptureFilters = (filters: FlowCaptureFilter[]): boolean => {
  if (filters.length <= 1) return false;
  let hasConflict = false;
  const combined = filters.reduce<FlowCaptureFilter | undefined>((result, rule) => {
    if (hasConflict) return undefined;
    if (!result) return { ...rule };
    const conflicts = Object.keys(rule).some(key => result[key as keyof FlowCaptureFilter] !== undefined);
    if (conflicts) hasConflict = true;
    return conflicts ? undefined : { ...result, ...rule };
  }, undefined);
  filters.splice(0, filters.length);
  if (combined && !hasConflict) filters.push(combined);
  return hasConflict;
};

const queryValue = (value: string): string => JSON.stringify(value);

const isNodeFallback = (record: Record, side: 'Src' | 'Dst'): boolean => {
  const type = value(record, `${side}K8S_Type` as keyof Record['fields']);
  const ownerType = value(record, `${side}K8S_OwnerType` as keyof Record['fields']);
  const name = value(record, `${side}K8S_Name` as keyof Record['fields']);
  const hostName = value(record, `${side}K8S_HostName` as keyof Record['fields']);
  return type === 'Node' || ownerType === 'Node' || (Boolean(name) && name === hostName);
};

const healthScopeQuery = (kind: HealthSuperKind, resourceHealth: HealthStat): string | undefined => {
  if (!resourceHealth.name || kind === 'Global') return undefined;
  // A node capture is already constrained by spec.nodeSelector. Repeating the
  // same hostname in an FLP query is redundant.
  const scopeField = kind === 'Namespace' ? 'K8S_Namespace' : undefined;
  if (scopeField) {
    const value = queryValue(resourceHealth.name);
    return `(Src${scopeField}=${value} OR Dst${scopeField}=${value})`;
  }
  if (kind === 'Owner' && resourceHealth.k8sKind && resourceHealth.namespace) {
    const name = queryValue(resourceHealth.name);
    const namespace = queryValue(resourceHealth.namespace);
    const ownerType = queryValue(resourceHealth.k8sKind);
    return (
      `((SrcK8S_OwnerName=${name} AND SrcK8S_OwnerType=${ownerType} AND SrcK8S_Namespace=${namespace}) OR ` +
      `(DstK8S_OwnerName=${name} AND DstK8S_OwnerType=${ownerType} AND DstK8S_Namespace=${namespace}))`
    );
  }
  return undefined;
};

/** Creates a capture scoped to the resource represented by a Network Health alert. */
export const captureFromHealthItem = (
  kind: HealthSuperKind,
  resourceHealth: HealthStat,
  _item: HealthItem
): FlowCaptureResource => {
  const query = healthScopeQuery(kind, resourceHealth);
  const capture: FlowCaptureResource = {
    apiVersion: 'flows.netobserv.io/v1alpha1',
    kind: 'FlowCapture',
    metadata: { name: `flowcapture-${Date.now()}` },
    spec: {
      outputType: 'flows',
      filters: [],
      ...(query ? { queries: [query] } : {})
    }
  };
  if (kind === 'Node' && resourceHealth.name) {
    capture.spec = {
      ...capture.spec,
      nodeSelector: { 'kubernetes.io/hostname': resourceHealth.name }
    };
  }
  return capture;
};

const topologyScopeField: { [key: string]: string } = {
  namespace: 'K8S_Namespace',
  host: 'K8S_HostName',
  zone: 'K8S_Zone',
  udn: 'K8S_NetworkName',
  subnet: 'SubnetLabel'
};

const topologyPeerSideClauses = (
  peer: NodeData['peer'],
  nodeType: string,
  side: 'Src' | 'Dst',
  omitHostName: boolean
): string[] => {
  const clauses: string[] = [];
  if (peer.resource) {
    clauses.push(`${side}K8S_Type=${queryValue(peer.resource.type)}`);
    if (peer.namespace) clauses.push(`${side}K8S_Namespace=${queryValue(peer.namespace)}`);
    clauses.push(`${side}K8S_Name=${queryValue(peer.resource.name)}`);
  } else if (peer.owner) {
    clauses.push(
      `${side}K8S_OwnerType=${queryValue(peer.owner.type)}`,
      `${side}K8S_OwnerName=${queryValue(peer.owner.name)}`
    );
    if (peer.namespace) clauses.push(`${side}K8S_Namespace=${queryValue(peer.namespace)}`);
  } else {
    const scopeField = topologyScopeField[nodeType];
    const scopeValue = peer[nodeType];
    if (scopeField && typeof scopeValue === 'string' && !(omitHostName && scopeField === 'K8S_HostName')) {
      clauses.push(`${side}${scopeField}=${queryValue(scopeValue)}`);
    } else if (nodeType === 'cluster' && peer.cluster) {
      clauses.push(`K8S_ClusterName=${queryValue(peer.cluster)}`);
    }
  }
  return clauses;
};

const queryFromTopologyPeer = (
  data: NodeData,
  direction: 'ingress' | 'egress' | undefined,
  omitHostName: boolean
): string | undefined => {
  const source = topologyPeerSideClauses(data.peer, data.nodeType, 'Src', omitHostName);
  const destination = topologyPeerSideClauses(data.peer, data.nodeType, 'Dst', omitHostName);
  if (direction === 'ingress') return source.length > 0 ? source.join(' AND ') : undefined;
  if (direction === 'egress') return destination.length > 0 ? destination.join(' AND ') : undefined;
  if (source.length === 0 || destination.length === 0) return undefined;
  return `(${source.join(' AND ')} OR ${destination.join(' AND ')})`;
};

const queryFromRecord = (record: Record): string | undefined => {
  const queryFields: Array<{ field: keyof Record['fields']; side?: 'Src' | 'Dst' }> = [
    { field: 'SrcAddr' },
    { field: 'DstAddr' },
    { field: 'SrcK8S_Namespace' },
    { field: 'DstK8S_Namespace' },
    { field: 'SrcK8S_Name', side: 'Src' },
    { field: 'DstK8S_Name', side: 'Dst' }
  ];
  const expressions = queryFields
    .filter(({ side }) => !side || !isNodeFallback(record, side))
    .map(({ field }) => {
      const fieldValue = value(record, field);
      return fieldValue ? `${field}=${queryValue(fieldValue)}` : undefined;
    })
    .filter((query): query is string => Boolean(query));
  return expressions.length > 0 ? expressions.join(' AND ') : undefined;
};

/** Converts the currently selected flow into the agent filter vocabulary. */
export const captureFromRecord = (record: Record): FlowCaptureResource => {
  const fields = record.fields;
  const filters: FlowCaptureFilter[] = [];
  const src = value(record, 'SrcAddr');
  const dst = value(record, 'DstAddr');
  const proto = value(record, 'Proto');
  const flowRule: FlowCaptureFilter = {
    ...(proto ? { protocol: normalizeProtocol(proto) } : {}),
    ...(fields.SrcPort ? { sourcePort: fields.SrcPort } : {}),
    ...(fields.DstPort ? { destPort: fields.DstPort } : {})
  };
  const srcAddress = src && normalizeAddress(src);
  const dstAddress = dst && normalizeAddress(dst);
  if (srcAddress)
    filters.push({
      ...flowRule,
      cidr: srcAddress,
      ...(dst ? { peerIP: dst } : {}),
      direction: 'Ingress'
    });
  if (dstAddress)
    filters.push({
      ...flowRule,
      cidr: dstAddress,
      ...(src ? { peerIP: src } : {}),
      direction: 'Egress'
    });
  if (!srcAddress && !dstAddress && Object.keys(flowRule).length > 0) filters.push(flowRule);
  const query = queryFromRecord(record);
  const interfaces = fields.Interfaces ?? record.labels.Interfaces;
  const capture: FlowCaptureResource = {
    apiVersion: 'flows.netobserv.io/v1alpha1',
    kind: 'FlowCapture',
    metadata: { name: `flowcapture-${Date.now()}` },
    spec: {
      outputType: 'flows',
      filters,
      ...(query ? { queries: [query] } : {}),
      ...(interfaces?.length ? { interfaces: [...new Set(interfaces)] } : {})
    }
  };
  addNodeSelector(capture, [value(record, 'SrcK8S_HostName'), value(record, 'DstK8S_HostName')]);
  return capture;
};

/** Converts the active console filters into the FlowCapture agent vocabulary. */
export const captureFromFilters = (filters: Filters): FlowCaptureResource => {
  const capture: FlowCaptureResource = {
    apiVersion: 'flows.netobserv.io/v1alpha1',
    kind: 'FlowCapture',
    metadata: { name: `flowcapture-${Date.now()}` },
    spec: { outputType: 'flows', filters: [] }
  };
  const captureFilters = capture.spec!.filters!;
  const hasUnrepresentableAddresses = hasUnrepresentableAddress(filters);
  const skipAgentFilters =
    hasUnrepresentableAddresses ||
    (filters.match === 'any' && (hasMixedAgentAndPipelineFilters(filters) || hasUnsafeAgentAlternatives(filters)));
  const add = (
    filter: Filters['list'][number],
    key: keyof FlowCaptureFilter,
    direction?: string,
    transform: (input: string) => string | undefined = cleanFilterValue
  ) => {
    filter.values
      .filter(value => !value.disabled)
      .forEach(value => {
        const cleaned = transform(value.v);
        if (!cleaned) return;
        const numeric = ['port', 'sourcePort', 'destPort', 'icmpType', 'icmpCode', 'sampling'].includes(key);
        if (numeric && Number.isNaN(Number(cleaned))) return;
        captureFilters.push({
          [key]: numeric ? Number(cleaned) : cleaned,
          ...(normalizeDirection(direction) ? { direction: normalizeDirection(direction) } : {})
        } as FlowCaptureFilter);
      });
  };
  const addAddress = (filter: Filters['list'][number], direction?: string) => {
    filter.values
      .filter(value => !value.disabled)
      .forEach(value => {
        const address = normalizeAddress(value.v);
        if (address) {
          captureFilters.push({
            cidr: address,
            ...(normalizeDirection(direction) ? { direction: normalizeDirection(direction) } : {})
          });
        }
      });
  };

  filters.list
    .filter(filter => !skipAgentFilters && filter.compare === FilterCompare.equal)
    .forEach(filter => {
      switch (filter.def.id) {
        case 'address':
          addAddress(filter);
          break;
        case 'src_address':
          addAddress(filter, 'Ingress');
          break;
        case 'dst_address':
          addAddress(filter, 'Egress');
          break;
        case 'protocol':
          add(filter, 'protocol', undefined, normalizeProtocol);
          break;
        case 'direction':
          add(filter, 'direction', undefined, value => normalizeDirection(cleanFilterValue(value)));
          break;
        case 'port':
          add(filter, 'port');
          break;
        case 'src_port':
          add(filter, 'sourcePort', undefined, value => getPort(cleanFilterValue(value)) || cleanFilterValue(value));
          break;
        case 'dst_port':
          add(filter, 'destPort', undefined, value => getPort(cleanFilterValue(value)) || cleanFilterValue(value));
          break;
        case 'icmp_type':
          add(filter, 'icmpType');
          break;
        case 'icmp_code':
          add(filter, 'icmpCode');
          break;
        case 'tcp_flags':
          add(filter, 'tcpFlags');
          break;
        case 'pkt_drop_state':
          break;
        default:
          break;
      }
    });

  let forcePipelineQuery =
    hasUnrepresentableAddresses || (filters.match === 'any' && hasUnsafeAgentAlternatives(filters));
  if (filters.match === 'all' && captureFilters.length > 1) {
    forcePipelineQuery = mergeConjunctiveCaptureFilters(captureFilters);
  }

  const query = queryFromFilters(filters);
  const completeQuery = forcePipelineQuery ? queryFromFilters(filters, true) : query;
  if (completeQuery) capture.spec = { ...capture.spec, queries: [completeQuery] };

  return capture;
};

/** Creates a capture from a topology selection and retains the selected node/edge context. */
export const captureFromTopologyElement = (
  filters: Filters,
  source?: NodeData,
  destination?: NodeData
): FlowCaptureResource => {
  const capture = captureFromFilters(filters);
  const captureFilters = capture.spec!.filters!;
  addTopologyPeer(captureFilters, source?.peer, destination ? 'ingress' : undefined);
  addTopologyPeer(captureFilters, destination?.peer, 'egress');
  const topologyFilterConflict = filters.match === 'all' && mergeConjunctiveCaptureFilters(captureFilters);
  const hosts = [source?.peer.host, destination?.peer.host];
  const omitHostName = uniqueHosts(hosts).length === 1;
  const topologyQueries = [
    source && queryFromTopologyPeer(source, destination ? 'ingress' : undefined, omitHostName),
    destination && queryFromTopologyPeer(destination, 'egress', omitHostName)
  ].filter((query): query is string => Boolean(query));
  const baseQuery = topologyFilterConflict ? queryFromFilters(filters, true) : capture.spec?.queries?.[0];
  if (topologyQueries.length > 0) {
    const topologyQuery = topologyQueries.join(' AND ');
    capture.spec = {
      ...capture.spec,
      queries: [baseQuery ? `(${baseQuery}) AND (${topologyQuery})` : topologyQuery]
    };
  } else if (baseQuery) {
    capture.spec = { ...capture.spec, queries: [baseQuery] };
  }
  addNodeSelector(capture, hosts);
  return capture;
};
