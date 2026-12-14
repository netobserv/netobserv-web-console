import { DataSource } from '../model/flow-query';
import { ContextSingleton } from './context';
import { TimeRange } from './datetime';
import { URLParam } from './url';

export const getTrafficURL = (
  filters: string[],
  match: 'all' | 'bidirectional',
  range?: TimeRange,
  namespace?: string,
  dataSource?: DataSource
): string | undefined => {
  const params = new URLSearchParams({ [URLParam.Filters]: filters.join(';'), [URLParam.Match]: match });
  if (dataSource) params.set(URLParam.DataSource, dataSource);
  if (namespace) params.set('namespace', namespace);
  if (range) {
    params.set(URLParam.StartTime, String(range.from));
    params.set(URLParam.EndTime, String(range.to));
  }
  return ContextSingleton.getUrl('network-traffic', `?${params}`);
};

const INCIDENT_WINDOW_SECONDS = 300;

export const getIncidentRange = (activeAt?: string, now = Date.now()): TimeRange | undefined => {
  const onset = Math.floor(Date.parse(activeAt ?? '') / 1000);
  const end = Math.floor(now / 1000);
  if (!Number.isFinite(onset) || onset <= 0 || onset > end) return undefined;
  return {
    from: onset - INCIDENT_WINDOW_SECONDS,
    to: Math.min(end, onset + INCIDENT_WINDOW_SECONDS)
  };
};
