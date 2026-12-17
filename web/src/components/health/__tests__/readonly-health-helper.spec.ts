import { Rule } from '@openshift-console/dynamic-plugin-sdk';
import { isOvnPlatformAlertName, OVN_PLATFORM_ALERT_NAMES } from '../ovn-platform-alerts';
import {
  buildReadonlyStats,
  countReadonlyActiveAlerts,
  getNodeNameFromLabels,
  getPeerNameFromLabels,
  getReadonlySummaryCounts,
  getReadonlyTabStats,
  PEER_GROUPING
} from '../readonly-health-helper';

const makeRule = (
  name: string,
  state: 'firing' | 'pending' | 'silenced',
  labels: Record<string, string> = {}
): Rule => ({
  id: `rule-${name}`,
  name,
  query: 'vector(1)',
  duration: 600,
  labels: { severity: 'warning' },
  annotations: { summary: `${name} summary` },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  state: state as any,
  type: 'alerting',
  alerts: [
    {
      labels: { severity: 'warning', alertname: name, ...labels },
      annotations: { summary: `${name} summary` },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      state: state as any,
      value: 1,
      activeAt: '2026-08-12T10:00:00Z'
    }
  ]
});

describe('ovn-platform-alerts', () => {
  it('contains expected downstream (CNO) and upstream alert names', () => {
    expect(OVN_PLATFORM_ALERT_NAMES).toContain('OVNKubernetesNodePodAddError');
    expect(OVN_PLATFORM_ALERT_NAMES).toContain('NorthboundStale');
    expect(OVN_PLATFORM_ALERT_NAMES).toContain('OvnKubeNoRunningManager');
    expect(OVN_PLATFORM_ALERT_NAMES).toContain('OVNKubeAllocatedV4SubnetsDoNotMatch');
  });

  it('matches allowlisted downstream and upstream names only', () => {
    expect(isOvnPlatformAlertName('OVNKubernetesNodePodAddError')).toBe(true);
    expect(isOvnPlatformAlertName('OvnKubeNoRunningManager')).toBe(true);
    expect(isOvnPlatformAlertName('NetObservNoFlows')).toBe(false);
  });
});

describe('readonly-health-helper', () => {
  it('extracts node name from labels', () => {
    expect(getNodeNameFromLabels({ node: 'worker-1' })).toBe('worker-1');
    expect(getNodeNameFromLabels({ instance: '10.0.0.1:9090' })).toBe('10.0.0.1');
    expect(getNodeNameFromLabels({ instance: '[2001:db8::1]:9090' })).toBe('2001:db8::1');
    expect(getNodeNameFromLabels({})).toBeUndefined();
  });

  it('groups cluster-wide and per-node alerts', () => {
    const rules = [
      makeRule('NorthboundStale', 'firing'),
      makeRule('OVNKubernetesNodePodAddError', 'firing', { node: 'worker-a' }),
      makeRule('OVNKubernetesNodePodDeleteError', 'pending', { instance: 'worker-b:9090' })
    ];
    const stats = buildReadonlyStats(rules, true, 'OVN');
    expect(stats.available).toBe(true);
    expect(stats.grouping.kind).toBe('node');
    expect(stats.global.critical.firing).toHaveLength(0);
    expect(stats.global.warning.firing).toHaveLength(1);
    expect(stats.groups).toHaveLength(2);
    expect(stats.groups.find(s => s.name === 'worker-b')).toBeDefined();
    expect(countReadonlyActiveAlerts(stats)).toBe(3);
    expect(getReadonlyTabStats(stats)).toHaveLength(3);
  });

  it('merges node and instance identities for the same host', () => {
    const rules = [
      makeRule('OVNKubernetesNodePodAddError', 'firing', { node: 'worker-a' }),
      makeRule('OVNKubernetesNodePodDeleteError', 'pending', { instance: 'worker-a:9095' })
    ];
    const stats = buildReadonlyStats(rules, true, 'OVN');
    expect(stats.groups).toHaveLength(1);
    expect(stats.groups[0].name).toBe('worker-a');
    expect(countReadonlyActiveAlerts(stats)).toBe(2);
  });

  it('groups alerts by peer with the peer grouping', () => {
    const rules = [
      makeRule('BGPSessionDown', 'firing', { peer: '10.0.45.12' }),
      makeRule('BGPPeerFlapping', 'pending', { peer: '10.0.45.13' }),
      makeRule('BGPNoPrefixesAnnounced', 'firing', { peer: '10.0.45.12' }),
      makeRule('BFDSessionDown', 'firing')
    ];
    const stats = buildReadonlyStats(rules, true, 'BGP', PEER_GROUPING);
    expect(stats.grouping.kind).toBe('peer');
    expect(stats.grouping.superKind).toBe('Peer');
    expect(stats.global.warning.firing).toHaveLength(1);
    expect(stats.groups).toHaveLength(2);
    expect(stats.groups.find(s => s.name === '10.0.45.12')).toBeDefined();
    expect(stats.groups.find(s => s.name === '10.0.45.13')).toBeDefined();
    stats.groups.forEach(stat => expect(stat.k8sKind).toBe('Peer'));
    expect(countReadonlyActiveAlerts(stats)).toBe(4);
    expect(getReadonlyTabStats(stats)).toHaveLength(3);
  });

  it('extracts peer names from labels', () => {
    expect(getPeerNameFromLabels({ peer: '10.0.45.12' })).toBe('10.0.45.12');
    expect(getPeerNameFromLabels({ instance: '10.0.45.12:9090' })).toBe('10.0.45.12:9090');
    expect(getPeerNameFromLabels({})).toBeUndefined();
  });


  it('marks unavailable when no allowlisted rules are present', () => {
    const stats = buildReadonlyStats([], false, 'OVN');
    expect(stats.available).toBe(false);
    expect(countReadonlyActiveAlerts(stats)).toBe(0);
  });

  it('summarizes OVN alerts by severity and state', () => {
    const rules = [
      makeRule('NoRunningOvnControlPlane', 'firing'),
      makeRule('NorthboundStale', 'firing'),
      makeRule('OVNKubernetesNodePodDeleteError', 'silenced', { instance: 'worker-b:9090' }),
      makeRule('NodeWithoutOVNKubeNodePodRunning', 'pending', { node: 'worker-a' })
    ];
    rules[0].alerts[0].labels.severity = 'critical';
    const stats = buildReadonlyStats(rules, true, 'OVN');
    const counts = getReadonlySummaryCounts(stats);
    expect(counts.critical.firing).toBe(1);
    expect(counts.warning.firing).toBe(1);
    expect(counts.warning.pending).toBe(1);
    expect(counts.warning.silenced).toBe(1);
  });
});
