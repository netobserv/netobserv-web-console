import type { NetworkingScope } from '../../openshift/networking-scope';
import type { HealthStat, HealthSuperKind } from './health-helper';

export const getHealthConfigurationScope = (
  kind: HealthSuperKind,
  { name, namespace, k8sKind }: HealthStat
): NetworkingScope | undefined => {
  if (kind === 'Namespace' && name) return { namespace: name };
  if (kind === 'Global' || (!namespace && !(k8sKind && name))) return undefined;
  return {
    namespace,
    resource: k8sKind && name ? { kind: k8sKind, name, namespace } : undefined
  };
};
