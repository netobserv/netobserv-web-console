import { TFunction } from 'i18next';
import _ from 'lodash';
import percentile from 'percentile';
import { Field } from '../api/ipfix';
import {
  GenericMetric,
  GenericMetricTls,
  MetricStats,
  NameAndType,
  Stats,
  TopologyMetricPeer,
  TopologyMetrics
} from '../api/query-response';
import { MetricFunction, MetricType } from '../model/flow-query';
import { getCustomScopes } from '../model/scope';
import { NodeData } from '../model/topology';
import { roundTwoDigits } from './count';
import { formatDurationAboveMillisecond } from './duration';
import { valueFormat } from './format';
import { getPeerId, idUnknown } from './ids';

export type MergedTlsVersionMetricRow = {
  metric: GenericMetric;
  /** First raw TLSVersion in the bucket — use for quick-filters so values match Loki labels. */
  filterValue: string;
};

const shortKindMap: { [k: string]: string } = {
  Service: 'svc',
  Deployment: 'depl',
  DaemonSet: 'ds',
  StatefulSet: 'sts',
  VirtualMachine: 'vm',
  VirtualMachineInstance: 'vmi'
};

export const percentileValues = [90, 99];

/** Merge TLS dimensions from TlsFlows rows (same scope + TLSVersion) into volume topology rows by src/dst peer ids. */
export const mergeTlsIntoTopologyMetrics = (
  volume: TopologyMetrics[],
  tlsRows: TopologyMetrics[]
): TopologyMetrics[] => {
  const mergeTls = (a: GenericMetricTls | undefined, b: GenericMetricTls | undefined): GenericMetricTls | undefined => {
    const versions = _.uniq([...(a?.versions || []), ...(b?.versions || [])]);
    const groups = _.uniq([...(a?.groups || []), ...(b?.groups || [])]);
    if (!versions.length && !groups.length) {
      return undefined;
    }
    return {
      ...(versions.length ? { versions } : {}),
      ...(groups.length ? { groups } : {})
    };
  };

  const tlsByEdge = new Map<string, TopologyMetrics[]>();
  for (const t of tlsRows) {
    const key = `${t.source.id}@${t.destination.id}`;
    const list = tlsByEdge.get(key);
    if (list) {
      list.push(t);
    } else {
      tlsByEdge.set(key, [t]);
    }
  }

  return volume.map(m => {
    const matches = tlsByEdge.get(`${m.source.id}@${m.destination.id}`) ?? [];
    if (!matches.length) {
      return m;
    }
    let mergedTls = m.tls;
    for (const t of matches) {
      mergedTls = mergeTls(mergedTls, t.tls);
    }
    if (!mergedTls) {
      return m;
    }
    return { ...m, tls: mergedTls };
  });
};

type PeerDisplayFields = Partial<TopologyMetricPeer> & {
  resourceKind?: string;
  isAmbiguous?: boolean;
};

/** Restore display methods on topology peers received from the backend. */
export const hydratePeer = (peer: PeerDisplayFields): TopologyMetricPeer => {
  const hydrated: TopologyMetricPeer = {
    ...peer,
    id: peer.id || idUnknown,
    isAmbiguous: !!peer.isAmbiguous,
    getDisplayName: () => undefined
  };

  const setForNameAndType = (nt: NameAndType) => {
    const { type, name } = nt;
    hydrated.resourceKind = hydrated.resourceKind || type;
    hydrated.getDisplayName = (inclNamespace, disambiguate) => {
      const disamb = disambiguate && hydrated.isAmbiguous ? ` (${shortKindMap[type] || type.toLowerCase()})` : '';
      return (hydrated.namespace && inclNamespace ? `${hydrated.namespace}.${name}` : name) + disamb;
    };
  };

  if (hydrated.resource) {
    setForNameAndType(hydrated.resource);
  } else if (hydrated.owner) {
    setForNameAndType(hydrated.owner);
  } else {
    const custom = getCustomScopes().find(sc => sc.name === hydrated.resourceKind && hydrated[sc.id]);
    if (custom) {
      hydrated.getDisplayName = () => hydrated[custom.id] as string;
    } else {
      getCustomScopes()
        .slice()
        .reverse()
        .forEach(sc => {
          const value = hydrated[sc.id] as string | undefined;
          if (value && hydrated.getDisplayName(false, false) === undefined) {
            hydrated.resourceKind ||= sc.name;
            hydrated.getDisplayName = () => value;
          }
        });
    }
    if (hydrated.getDisplayName(false, false) === undefined) {
      if (hydrated.subnetLabel && hydrated.addr) {
        hydrated.getDisplayName = () => `${hydrated.subnetLabel} (${hydrated.addr})`;
      } else if (hydrated.subnetLabel) {
        hydrated.getDisplayName = () => hydrated.subnetLabel;
      } else if (hydrated.addr) {
        hydrated.getDisplayName = () => hydrated.addr;
      }
    }
  }
  return hydrated;
};

export const hydrateTopologyMetrics = (metrics: TopologyMetrics[]): TopologyMetrics[] =>
  metrics.map(metric => ({
    ...metric,
    source: hydratePeer(metric.source),
    destination: hydratePeer(metric.destination)
  }));

export const genericMetricsFromTopology = (metrics: TopologyMetrics[], aggregateBy: Field): GenericMetric[] =>
  metrics.map(metric => {
    const displayName = metric.source.getDisplayName(false, false);
    return {
      name: displayName || (metric.source.id !== idUnknown ? metric.source.id : ''),
      values: metric.values,
      stats: metric.stats,
      aggregateBy,
      ...(metric.tls ? { tls: metric.tls } : {})
    };
  });

export const createPeer = (fields: Partial<TopologyMetricPeer>): TopologyMetricPeer => {
  const newPeer: TopologyMetricPeer = {
    id: getPeerId(fields),
    addr: fields.addr,
    resource: fields.resource,
    owner: fields.owner,
    subnetLabel: fields.subnetLabel,
    isAmbiguous: false,
    getDisplayName: () => undefined
  };

  const setForNameAndType = (nt: NameAndType) => {
    const { type, name } = nt;
    newPeer.resourceKind = type;
    newPeer.getDisplayName = (inclNamespace, disambiguate) => {
      const disamb = disambiguate && newPeer.isAmbiguous ? ` (${shortKindMap[type] || type.toLowerCase()})` : '';
      return (newPeer.namespace && inclNamespace ? `${newPeer.namespace}.${name}` : name) + disamb;
    };
  };

  if (fields.resource) {
    // Resource kind
    setForNameAndType(fields.resource);
  } else if (fields.owner) {
    // Owner kind
    setForNameAndType(fields.owner);
  }

  // append custom scope fields to peer and set kind + display if not already done
  getCustomScopes()
    .reverse()
    .forEach(sc => {
      newPeer[sc.id] = fields[sc.id] as string;
      if (!newPeer.resourceKind && newPeer[sc.id]) {
        newPeer.resourceKind = sc.name;
        newPeer.getDisplayName = () => newPeer[sc.id] as string;
      }
    });

  // fallback on address and/or subnet label if nothing else available
  if (!newPeer.resourceKind) {
    if (fields.subnetLabel && fields.addr) {
      newPeer.getDisplayName = () => `${fields.subnetLabel} (${fields.addr})`;
    } else if (fields.subnetLabel) {
      newPeer.getDisplayName = () => fields.subnetLabel;
    } else if (fields.addr) {
      newPeer.getDisplayName = () => fields.addr;
    }
  }
  return newPeer;
};

/**
 * normalizeMetrics fills all missing or NaN datapoints with zeros
 */
export const normalizeMetrics = (
  values: [number, unknown][],
  start: number,
  end: number,
  step: number,
  forceZeros: boolean
): [number, number][] => {
  let normalized: [number, number][];
  if (forceZeros) {
    // Normalize by counting all NaN as zeros
    normalized = values.map(dp => {
      let val = Number(dp[1]);
      if (_.isNaN(val)) {
        val = 0;
      }
      return [dp[0], val];
    });

    // Normalize by filling missing datapoints with zeros.
    // The iteration count is capped: a bogus [start,end] range (e.g. stale data vs. "now") would
    // otherwise fill millions of points and freeze the browser.
    const maxPoints = 10000;
    for (let current = start, i = 0; current < end && i < maxPoints; current += step, i++) {
      if (!getValueCloseTo(normalized, current, step)) {
        normalized.push([current, 0]);
      }
    }
  } else {
    // skipping NaN
    normalized = values
      .filter(dp => !_.isNaN(Number(dp[1])))
      .map(dp => {
        return [dp[0], Number(dp[1])];
      });
  }

  return normalized.sort((a, b) => a[0] - b[0]);
};

const getValueCloseTo = (values: [number, number][], timestamp: number, step: number): number | undefined => {
  const tolerance = step / 2;
  const datapoint = values.find(dp => dp[0] > timestamp - tolerance && dp[0] < timestamp + tolerance);
  return datapoint ? datapoint[1] : undefined;
};

/**
 * computeStats computes avg, max and total. Input metric is always the bytes rate (Bps).
 */
export const computeStats = (ts: [number, number][]): MetricStats => {
  if (ts.length === 0) {
    return { sum: 0, latest: 0, avg: 0, min: 0, max: 0, percentiles: percentileValues.map(() => 0), total: 0 };
  }

  const values = ts.map(dp => dp[1]);
  const filteredValues = values.filter(v => !Number.isNaN(v));
  if (!filteredValues.length) {
    return { sum: 0, latest: 0, avg: 0, min: 0, max: 0, percentiles: percentileValues.map(() => 0), total: 0 };
  }

  // Compute stats
  const sum = filteredValues.reduce((prev, cur) => prev + cur, 0);
  const avg = sum / filteredValues.length;
  const min = Math.min(...filteredValues);
  const max = Math.max(...filteredValues);
  const percentiles = percentile(percentileValues, filteredValues) as number[];
  const latest = filteredValues[filteredValues.length - 1];

  return {
    sum,
    latest: roundTwoDigits(latest),
    avg: roundTwoDigits(avg),
    min: roundTwoDigits(min),
    max: roundTwoDigits(max),
    percentiles: percentiles.map(p => roundTwoDigits(p)),
    total: Math.floor(avg * (ts[ts.length - 1][0] - ts[0][0]))
  };
};

export const getFormattedValue = (v: number, mt: MetricType, mf: MetricFunction, t: TFunction): string => {
  if (mt === 'DnsLatencyMs' || mt === 'TimeFlowRttNs') {
    return formatDurationAboveMillisecond(v);
  } else {
    switch (mt) {
      case 'PktDropBytes':
      case 'Bytes':
        if (mf !== 'rate') {
          return valueFormat(v, 1, t('B'));
        }
        return valueFormat(v, 1, t('Bps'));
      case 'PktDropPackets':
      case 'Packets':
        if (mf !== 'rate') {
          return valueFormat(v, 1, t('P'));
        }
        return valueFormat(v, 1, t('Pps'));
      case 'Flows':
        if (mf !== 'rate') {
          return valueFormat(v, 1, t('flows'));
        }
        return valueFormat(v, 1, t('fps'));
      default:
        return valueFormat(v, 1);
    }
  }
};

// matchPeer returns true is the peer id (= a given metric) equals, or contains the node id
//  E.g: peer id "h=host1,n=ns2,o=Deployment.depl-a,r=Pod.depl-a-12345,a=1.2.3.7" contains group id "h=host1"
export const matchPeer = (data: NodeData, peer: TopologyMetricPeer): boolean => {
  if (data.peer.id === idUnknown) {
    return peer.id === idUnknown;
  }
  return peer.id.includes(data.peer.id);
};

export const isUnknownPeer = (peer: TopologyMetricPeer): boolean => peer.id === idUnknown;

const stepFromGenericValues = (values: [number, number][]): number => {
  if (values.length < 2) {
    return 1;
  }
  const d = values[1][0] - values[0][0];
  return Number.isFinite(d) && d > 0 ? d : 1;
};

const combineValues = (
  values1: [number, number][],
  values2: [number, number][],
  step: number,
  op: (a: number, b: number) => number
): [number, number][] => {
  return values1.map(dp1 => {
    const t = dp1[0];
    const v1 = dp1[1];
    const v2 = getValueCloseTo(values2, t, step);
    if (v2 === undefined) {
      // shouldn't happen in theory since metrics are normalized, except on end timerange boundary
      return [t, op(v1, 0)];
    }
    return [t, op(v1, v2)];
  });
};

/**
 * Merge metrics rows that share the same TLSVersion label (after trim). Preserves raw Loki label strings.
 */
export const mergeTlsVersionUsageMetrics = (rows: GenericMetric[]): MergedTlsVersionMetricRow[] => {
  type Bucket = { displayName: string; filterValue: string; rows: GenericMetric[] };
  const buckets = new Map<string, Bucket>();

  for (const row of rows) {
    const display = row.name.trim();
    if (!display) {
      continue;
    }
    let b = buckets.get(display);
    if (!b) {
      b = { displayName: display, filterValue: row.name, rows: [] };
      buckets.set(display, b);
    }
    b.rows.push(row);
  }

  const merged: MergedTlsVersionMetricRow[] = [];
  for (const b of buckets.values()) {
    const { rows: group, displayName, filterValue } = b;
    if (group.length === 1) {
      const g0 = group[0];
      merged.push({
        metric: displayName === g0.name ? g0 : { ...g0, name: displayName },
        filterValue
      });
      continue;
    }
    const seedIndex = group.findIndex(row => row.values.length > 0);
    if (seedIndex < 0) {
      merged.push({
        metric: { ...group[0], name: displayName, values: [], stats: computeStats([]) },
        filterValue
      });
      continue;
    }
    const step = stepFromGenericValues(group[seedIndex].values);
    let values = group[seedIndex].values;
    for (let i = 0; i < group.length; i++) {
      if (i === seedIndex) {
        continue;
      }
      values = combineValues(values, group[i].values, step, (a, b) => a + b);
    }
    merged.push({
      metric: {
        ...group[0],
        name: displayName,
        values,
        stats: computeStats(values)
      },
      filterValue
    });
  }

  merged.sort((a, b) => a.metric.name.localeCompare(b.metric.name));
  return merged;
};

const combineMetrics = (
  metrics1: TopologyMetrics[],
  metrics2: TopologyMetrics[],
  step: number,
  op: (a: number, b: number) => number,
  ignoreAbsentMetric?: boolean
): TopologyMetrics[] => {
  const cache: Map<string, TopologyMetrics> = new Map();
  const keyFunc = (m: TopologyMetrics) => `${m.source.id}@${m.destination.id}`;
  metrics1.forEach(m => {
    cache.set(keyFunc(m), m);
  });
  metrics2.forEach(m => {
    const inCache = cache.get(keyFunc(m));
    if (inCache) {
      inCache.values = combineValues(inCache.values, m.values, step, op);
      inCache.stats = computeStats(inCache.values);
    } else if (!ignoreAbsentMetric) {
      cache.set(keyFunc(m), m);
    }
  });
  return Array.from(cache.values());
};

export const sumMetrics = (
  metrics1: TopologyMetrics[],
  metrics2: TopologyMetrics[],
  step: number
): TopologyMetrics[] => {
  return combineMetrics(metrics1, metrics2, step, (a, b) => a + b);
};

export const substractMetrics = (
  metrics1: TopologyMetrics[],
  metrics2: TopologyMetrics[],
  step: number
): TopologyMetrics[] => {
  return combineMetrics(metrics1, metrics2, step, (a, b) => a - b, true);
};

export const mergeStats = (prev: Stats | undefined, current: Stats): Stats => {
  if (!prev) {
    return current;
  }
  return {
    ...prev,
    limitReached: prev.limitReached || current.limitReached,
    numQueries: prev.numQueries + current.numQueries,
    dataSources: _.union(prev.dataSources, current.dataSources)
  };
};
