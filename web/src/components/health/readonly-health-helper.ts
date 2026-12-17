import { Rule } from '@openshift-console/dynamic-plugin-sdk';
import * as _ from 'lodash';
import { HealthItem, HealthStat, Severity, emptyStat, getAllHealthItems, rulesToHealthItems } from './health-helper';

export type ReadonlySeverityCounts = {
  firing: number;
  pending: number;
  silenced: number;
};

export type ReadonlySummaryCounts = Record<Severity, ReadonlySeverityCounts>;

const emptySeverityCounts = (): ReadonlySeverityCounts => ({ firing: 0, pending: 0, silenced: 0 });

export const getReadonlySummaryCounts = (stats: ReadonlyHealthStats): ReadonlySummaryCounts => {
  const counts: ReadonlySummaryCounts = {
    critical: emptySeverityCounts(),
    warning: emptySeverityCounts(),
    info: emptySeverityCounts()
  };
  const items = [stats.global, ...stats.groups].flatMap(stat => getAllHealthItems(stat));
  items.forEach(item => {
    const bucket = counts[item.severity] ?? counts.info;
    switch (item.state) {
      case 'firing':
        bucket.firing += 1;
        break;
      case 'pending':
        bucket.pending += 1;
        break;
      case 'silenced':
        bucket.silenced += 1;
        break;
      default:
        break;
    }
  });
  return counts;
};

/**
 * How a read-only context groups its alerts besides the cluster-wide (global) view: which alert
 * label identifies the grouping resource and how it is presented. Built-in contexts pick a
 * grouping when they are assembled (see health-contexts-fetcher.ts); annotation-routed contexts
 * default to nodes.
 */
export type ReadonlyGrouping = {
  /** Grouping flavor, used by renderers for labels and data-test ids. */
  kind: 'node' | 'peer';
  /** Label keys identifying the grouping resource, in priority order. */
  labelKeys: readonly string[];
  /** HealthSuperKind used for stat cards in the grouped view. */
  superKind: 'Node' | 'Peer';
};

export const NODE_GROUPING: ReadonlyGrouping = {
  kind: 'node',
  labelKeys: ['node', 'instance'],
  superKind: 'Node'
};

export const PEER_GROUPING: ReadonlyGrouping = {
  kind: 'peer',
  labelKeys: ['peer', 'instance'],
  superKind: 'Peer'
};

export type ReadonlyHealthStats = {
  /** At least one allowlisted platform alert rule exists in Prometheus. */
  available: boolean;
  /** Fallback human title for the context tab (annotation displayName or a formatted id). */
  displayName: string;
  /** How alerts are grouped besides the global view. */
  grouping: ReadonlyGrouping;
  global: HealthStat;
  groups: HealthStat[];
};

export const normalizeNodeLabelValue = (value: string): string => {
  if (value.startsWith('[')) {
    const end = value.indexOf(']');
    if (end !== -1 && end + 1 < value.length && value[end + 1] === ':') {
      return value.slice(1, end);
    }
    return value;
  }
  const colon = value.lastIndexOf(':');
  if (colon !== -1) {
    return value.slice(0, colon);
  }
  return value;
};

export const getNodeNameFromLabels = (labels: Record<string, string>): string | undefined => {
  for (const key of NODE_GROUPING.labelKeys) {
    const value = labels[key];
    if (value) {
      return normalizeNodeLabelValue(value);
    }
  }
  return undefined;
};

export const getPeerNameFromLabels = (labels: Record<string, string>): string | undefined => {
  for (const key of PEER_GROUPING.labelKeys) {
    const value = labels[key];
    if (value) {
      return value;
    }
  }
  return undefined;
};

/** Extract the grouping resource name from alert labels, or undefined for cluster-wide items. */
const getGroupNameFromLabels = (labels: Record<string, string>, grouping: ReadonlyGrouping): string | undefined => {
  for (const key of grouping.labelKeys) {
    const value = labels[key];
    if (value) {
      return grouping.kind === 'node' ? normalizeNodeLabelValue(value) : value;
    }
  }
  return undefined;
};

const pushItem = (stat: HealthStat, item: HealthItem) => {
  let bucket: HealthStat['critical'];
  switch (item.severity) {
    case 'critical':
      bucket = stat.critical;
      break;
    case 'warning':
      bucket = stat.warning;
      break;
    default:
      bucket = stat.other;
  }
  switch (item.state) {
    case 'firing':
      bucket.firing.push(item);
      break;
    case 'pending':
      bucket.pending.push(item);
      break;
    case 'silenced':
      bucket.silenced.push(item);
      break;
    default:
      break;
  }
};

/**
 * Build readonly-alerts context stats grouped by cluster-wide vs the context grouping
 * (nodes or peers). Excludes NetObserv health score.
 */
export const buildReadonlyStats = (
  alertRules: Rule[],
  available: boolean,
  displayName: string,
  grouping: ReadonlyGrouping = NODE_GROUPING
): ReadonlyHealthStats => {
  const items = rulesToHealthItems(alertRules, {}, []);
  const global = emptyStat('');
  const groupsMap = new Map<string, HealthStat>();

  items.forEach(item => {
    if (item.state === 'inactive') {
      return;
    }
    const groupName = getGroupNameFromLabels(item.labels, grouping);
    if (groupName) {
      let stat = groupsMap.get(groupName);
      if (!stat) {
        stat = emptyStat(groupName, undefined, grouping.superKind);
        groupsMap.set(groupName, stat);
      }
      pushItem(stat, item);
    } else {
      pushItem(global, item);
    }
  });

  const groups = _.sortBy(
    Array.from(groupsMap.values()).filter(stat => getAllHealthItems(stat).length > 0),
    s => s.name
  );

  return { available, displayName, grouping, global, groups };
};

export const countReadonlyActiveAlerts = (stats: ReadonlyHealthStats): number => {
  return getAllHealthItems(stats.global).length + stats.groups.reduce((n, s) => n + getAllHealthItems(s).length, 0);
};

export const getReadonlyTabStats = (stats: ReadonlyHealthStats): HealthStat[] => {
  const result: HealthStat[] = [];
  if (getAllHealthItems(stats.global).length > 0) {
    result.push(stats.global);
  }
  return result.concat(stats.groups);
};
