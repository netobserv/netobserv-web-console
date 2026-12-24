import { buildStats, computeHealthScore, getAllHealthItems, HealthItem } from '../components/health/health-helper';
import { Feature } from '../model/config';
import { FilterId } from '../model/filters';
import { DataSource } from '../model/flow-query';
import { getTrafficURL } from '../utils/traffic-links';
import { getScopeNamespace, NetworkingScope } from './networking-scope';

type TrafficFilter = { id: FilterId; value: string };
type TrafficScope = { filters: TrafficFilter[]; match: 'all' | 'bidirectional'; dataSource?: DataSource };

const singleFilter = (id: FilterId, value: string, match: TrafficScope['match']): TrafficScope => ({
  filters: [{ id, value }],
  match
});

const quotedValues = (values: string[]) => values.map(value => `"${value}"`).join(',');

export const getTrafficScope = (scope: NetworkingScope, features: readonly Feature[]): TrafficScope | undefined => {
  const { resource } = scope;
  const tenant = getScopeNamespace(scope);
  if (!resource || resource.kind === 'Namespace')
    return tenant ? singleFilter('src_namespace', `"${tenant}"`, 'bidirectional') : undefined;

  const { kind, name } = resource;
  switch (kind) {
    case 'Deployment':
    case 'StatefulSet':
    case 'DaemonSet':
    case 'ReplicaSet':
    case 'Job':
    case 'CronJob':
    case 'Pod':
    case 'VirtualMachine':
    case 'VirtualMachineInstance': {
      const resourceKind = kind === 'VirtualMachine' ? 'VirtualMachineInstance' : kind;
      return tenant ? singleFilter('src_resource', `${resourceKind}.${tenant}.${name}`, 'bidirectional') : undefined;
    }
    case 'Service':
      return tenant ? singleFilter('dst_resource', `Service.${tenant}.${name}`, 'all') : undefined;
    case 'Ingress':
    case 'Route':
      return tenant && scope.backendServices?.length
        ? {
            filters: [
              { id: 'dst_kind', value: '"Service"' },
              { id: 'dst_namespace', value: `"${tenant}"` },
              { id: 'dst_name', value: quotedValues(scope.backendServices) }
            ],
            match: 'all'
          }
        : undefined;
    case 'NodeInterface':
      return scope.agentIPs?.length
        ? {
            filters: [
              { id: 'agent_ip', value: quotedValues(scope.agentIPs) },
              { id: 'interfaces', value: `"${name}"` }
            ],
            match: 'all',
            dataSource: 'loki'
          }
        : undefined;
    case 'Node':
    case 'NodeGroup':
      return singleFilter('src_host_name', `"${name}"`, 'bidirectional');
    case 'NetworkAttachmentDefinition': {
      if (!resource.namespace || !features.includes('multiNetworks')) return undefined;
      if (resource.namespace === 'openshift-ovn-kubernetes' && name === 'default') {
        return {
          filters: [
            { id: 'src_network', value: '"primary"' },
            { id: 'src_kind', value: '"Pod"' }
          ],
          match: 'bidirectional'
        };
      }
      const names = scope.networkNames?.length ? scope.networkNames : [`${resource.namespace}/${name}`];
      return singleFilter('src_network', quotedValues(names), 'bidirectional');
    }
    case 'ClusterUserDefinedNetwork':
      return features.includes('udnMapping') ? singleFilter('udns', name, 'all') : undefined;
    case 'UserDefinedNetwork':
      return features.includes('udnMapping') && tenant ? singleFilter('udns', `${tenant}.${name}`, 'all') : undefined;
    default:
      return undefined;
  }
};

export const getScopedTrafficURL = (scope: NetworkingScope, filter: TrafficScope | undefined) => {
  return (
    filter &&
    getTrafficURL(
      filter.filters.map(({ id, value }) => `${id}=${value}`),
      filter.match,
      undefined,
      getScopeNamespace(scope),
      filter.dataSource
    )
  );
};

export const getNamespaceHealth = (items: HealthItem[], namespace: string) => {
  const { byNamespace, byOwner } = buildStats(
    items,
    item =>
      (item.superKind === 'Namespace' && item.name === namespace) ||
      (item.superKind === 'Owner' && item.namespace === namespace)
  );
  const scopedItems = [...byNamespace, ...byOwner].flatMap(getAllHealthItems);
  return {
    ...computeHealthScore(scopedItems),
    issues: scopedItems.filter(item => item.state === 'firing' || item.state === 'recording')
  };
};
