import { getRecordValue, Record } from '../../../api/ipfix';
import type { NetworkingScope } from '../../../openshift/networking-scope';

export const getRecordConfigurationScope = (record: Record, side: 'Src' | 'Dst'): NetworkingScope | undefined => {
  const kind = getRecordValue(record, `${side}K8S_Type`);
  const name = getRecordValue(record, `${side}K8S_Name`);
  const namespaceValue = getRecordValue(record, `${side}K8S_Namespace`);
  const namespace = typeof namespaceValue === 'string' && namespaceValue ? namespaceValue : undefined;
  const resource =
    typeof kind === 'string' && kind && typeof name === 'string' && name ? { kind, name, namespace } : undefined;
  return namespace || resource ? { namespace, resource } : undefined;
};
