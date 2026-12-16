import { ContextSingleton } from '../context';
import { getIncidentRange, getTrafficURL } from '../traffic-links';

describe('incident links', () => {
  it('centers a bounded time range on the incident onset', () => {
    const onset = '2026-12-14T12:00:00Z';
    const seconds = Date.parse(onset) / 1000;
    const range = getIncidentRange(onset, Date.parse('2026-12-14T12:02:00Z'));
    expect(range).toEqual({ from: seconds - 300, to: seconds + 120 });
    const url = new URL(getTrafficURL(['src_namespace="payments"'], 'bidirectional', range)!, 'http://console.test');
    expect(url.pathname).toBe('/console-netflow-traffic');
    expect(url.searchParams.get('startTime')).toBe(String(seconds - 300));
    expect(url.searchParams.get('endTime')).toBe(String(seconds + 120));
    expect(url.searchParams.get('match')).toBe('bidirectional');
  });

  it('omits missing, malformed and future start times', () => {
    const now = Date.parse('2026-12-14T12:00:00Z');
    expect(getIncidentRange(undefined, now)).toBeUndefined();
    expect(getIncidentRange('n/a', now)).toBeUndefined();
    expect(getIncidentRange('2026-12-14T12:05:00Z', now)).toBeUndefined();
    expect(ContextSingleton.getUrl('network-health')).toBe('/console-network-health');
  });
});
