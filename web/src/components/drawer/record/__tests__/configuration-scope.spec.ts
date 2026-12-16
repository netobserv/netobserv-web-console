import { Record } from '../../../../api/ipfix';
import { getRecordConfigurationScope } from '../configuration-scope';

const record: Record = {
  key: 1,
  labels: { SrcK8S_Type: 'Pod', SrcK8S_Namespace: 'client', DstK8S_Namespace: 'payments' },
  fields: { SrcK8S_Name: 'client-1', DstK8S_Name: 'api-1', DstK8S_Type: 'Pod' }
};

describe('flow configuration scope', () => {
  it('uses the enriched endpoint identities and omits unavailable endpoints', () => {
    expect(getRecordConfigurationScope(record, 'Src')).toMatchObject({
      resource: { kind: 'Pod', name: 'client-1', namespace: 'client' }
    });
    expect(getRecordConfigurationScope(record, 'Dst')).toMatchObject({
      resource: { kind: 'Pod', name: 'api-1', namespace: 'payments' }
    });
    expect(
      getRecordConfigurationScope({ key: 1, labels: {}, fields: { SrcAddr: '203.0.113.5' } }, 'Src')
    ).toBeUndefined();
  });
});
