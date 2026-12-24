import { Rule, RuleStates } from '@openshift-console/dynamic-plugin-sdk';
import { AlertsResult } from '../../../api/alert';
import { BGP_PLATFORM_ALERT_NAMES, discoverBgpPlatformRules, isBgpPlatformAlertName } from '../bgp-platform-alerts';

const makeGroup = (
  name: string,
  rules: Rule[],
  file = '/etc/prometheus/rules/bgp-cloud-connector/rules-frrk8s.yaml'
): AlertsResult['data']['groups'][number] => ({
  name,
  file,
  rules,
  interval: 30
});

const makeRule = (name: string, annotations: Record<string, string> = {}): Rule => ({
  id: name,
  name,
  query: 'vector(1)',
  duration: 600,
  labels: { severity: 'warning', netobserv: 'true' },
  annotations,
  state: 'inactive' as RuleStates,
  type: 'alerting',
  alerts: []
});

describe('bgp-platform-alerts', () => {
  it('contains the alert names shipped by bgp-cloud-connector rules-frrk8s.yaml', () => {
    expect(BGP_PLATFORM_ALERT_NAMES).toEqual([
      'BGPSessionDown',
      'BGPPeerFlapping',
      'BGPNoPrefixesReceived',
      'BGPNoPrefixesAnnounced',
      'BFDSessionDown',
      'BFDPeerFlapping'
    ]);
  });

  it('matches allowlisted names only', () => {
    expect(isBgpPlatformAlertName('BGPSessionDown')).toBe(true);
    expect(isBgpPlatformAlertName('BFDPeerFlapping')).toBe(true);
    expect(isBgpPlatformAlertName('NetObservNoFlows')).toBe(false);
    expect(isBgpPlatformAlertName('NoRunningOvnControlPlane')).toBe(false);
  });

  it('discovers allowlisted rules carrying the empty health annotation', () => {
    const groups = [
      makeGroup('BGPSessionHealth', [
        makeRule('BGPSessionDown', { netobserv_io_network_health: '{}' }),
        makeRule('UnrelatedAlert', { netobserv_io_network_health: '{}' })
      ]),
      makeGroup('BFDSessionHealth', [makeRule('BFDSessionDown', { netobserv_io_network_health: '{}' })])
    ];
    expect(discoverBgpPlatformRules(groups).map(r => r.name)).toEqual(['BGPSessionDown', 'BFDSessionDown']);
  });

  it('skips rules already routed via their annotation contextTab (future bgp-cloud-connector)', () => {
    const groups = [
      makeGroup('BGPSessionHealth', [
        makeRule('BGPSessionDown', { netobserv_io_network_health: '{"contextTab":"bgp","displayName":"BGP"}' }),
        makeRule('BGPPeerFlapping', { netobserv_io_network_health: '{}' })
      ])
    ];
    expect(discoverBgpPlatformRules(groups).map(r => r.name)).toEqual(['BGPPeerFlapping']);
  });
});
