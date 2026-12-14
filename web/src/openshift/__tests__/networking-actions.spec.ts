import { HealthItem } from '../../components/health/health-helper';
import { Feature } from '../../model/config';
import { ContextSingleton } from '../../utils/context';
import { getNamespaceHealth, getScopedTrafficURL, getTrafficScope } from '../networking-actions';
import { NetworkingScope } from '../networking-scope';

const trafficURL = (scope: NetworkingScope, features: Feature[] = []) =>
  getScopedTrafficURL(scope, getTrafficScope(scope, features));

describe('Network Configuration links', () => {
  beforeEach(() => ContextSingleton.init('openshift-console-plugin'));
  afterEach(() => ContextSingleton.init('standalone'));

  it('carries a namespace into Traffic and matches traffic in both directions', () => {
    const url = new URL(trafficURL({ namespace: 'payments' })!, 'http://console.test');
    expect(url.pathname).toBe('/netflow-traffic');
    expect(url.searchParams.get('filters')).toBe('src_namespace="payments"');
    expect(url.searchParams.get('match')).toBe('bidirectional');
    expect(url.searchParams.get('namespace')).toBe('payments');
  });

  it('scopes a Namespace resource by its name', () => {
    const resource = { kind: 'Namespace', name: 'payments' };
    const url = new URL(trafficURL({ resource })!, 'http://console.test');
    expect(url.searchParams.get('filters')).toBe('src_namespace="payments"');
    expect(url.searchParams.get('match')).toBe('bidirectional');
    expect(url.searchParams.get('namespace')).toBe('payments');
  });

  it('maps a VM to a VMI endpoint and a Service to a destination', () => {
    const vm = { kind: 'VirtualMachine', namespace: 'payments', name: 'api' };
    const service = { ...vm, kind: 'Service' };
    expect(new URL(trafficURL({ resource: vm })!, 'http://console.test').searchParams.get('filters')).toBe(
      'src_resource=VirtualMachineInstance.payments.api'
    );
    const target = new URL(trafficURL({ resource: service })!, 'http://console.test').searchParams;
    expect(target.get('filters')).toBe('dst_resource=Service.payments.api');
    expect(target.get('match')).toBe('all');
  });

  it('requires UDN mapping for UDN links and skips unsupported resources', () => {
    const udn = { kind: 'UserDefinedNetwork', namespace: 'payments', name: 'backend' };
    expect(trafficURL({ resource: udn }, ['multiNetworks'])).toBeUndefined();
    expect(
      new URL(trafficURL({ resource: udn }, ['udnMapping'])!, 'http://console.test').searchParams.get('filters')
    ).toBe('udns=payments.backend');
    expect(trafficURL({ resource: { ...udn, kind: 'NetworkPolicy' } }, ['udnMapping'])).toBeUndefined();
  });

  it('requires the NAD namespace and multi-network support for NAD links', () => {
    const resource = { kind: 'NetworkAttachmentDefinition', name: 'backend' };
    expect(trafficURL({ resource, namespace: 'payments' }, ['multiNetworks'])).toBeUndefined();
    expect(trafficURL({ resource: { ...resource, namespace: 'payments' } }, ['udnMapping'])).toBeUndefined();
  });
});

describe('namespace health summary', () => {
  const issue = (
    labels: HealthItem['labels'],
    metadata: Partial<HealthItem['metadata']>,
    state: HealthItem['state'] = 'firing'
  ): HealthItem => ({
    description: '',
    labels,
    metadata: { alertThresholdF: 0, upperBound: '1', upperBoundF: 1, unit: '', links: [], ...metadata },
    ruleName: 'packet_drop',
    severity: 'critical',
    state,
    summary: '',
    threshold: '',
    thresholdF: 0,
    upperBound: '',
    value: 1
  });

  it('counts active namespace and workload issues and skips other scopes', () => {
    expect(
      getNamespaceHealth(
        [
          issue({ namespace: 'payments' }, { namespaceLabels: ['namespace'] }),
          issue(
            { namespace: 'payments', name: 'api', kind: 'Deployment' },
            {
              namespaceLabels: ['namespace'],
              workloadLabels: ['name'],
              kindLabels: ['kind']
            },
            'recording'
          ),
          issue({ namespace: 'payments' }, { namespaceLabels: ['namespace'] }, 'inactive'),
          issue({ namespace: 'payments-qa' }, { namespaceLabels: ['namespace'] }),
          issue({ node: 'worker-1' }, { nodeLabels: ['node'] }),
          issue({}, {})
        ],
        'payments'
      ).issues
    ).toHaveLength(2);
  });

  it('scores scoped rules across severities and states, independent of the active issues list', () => {
    const critical = issue({ namespace: 'payments' }, { namespaceLabels: ['namespace'] });
    const pending = { ...critical, ruleName: 'pending', state: 'pending' as const, value: 0 };
    const unrelated = { ...critical, labels: { namespace: 'other' }, value: 0 };

    const summary = getNamespaceHealth([critical, critical, pending, unrelated], 'payments');

    expect(summary.issues).toHaveLength(1);
    expect(summary.details).toHaveLength(2);
    expect(summary.score).toBeCloseTo((0 + 6 * 0.3) / 1.3);
  });
});
