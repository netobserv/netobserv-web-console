import axios from 'axios';
import { Config, defaultConfig } from '../model/config';
import { ExportApiFormat } from '../model/export-format';
import { buildExportQuery } from '../model/export-query';
import { FlowQuery, StructuredFlowQuery, structuredToRawQuery } from '../model/flow-query';
import { MetricsExportRequest } from '../model/metrics-export-query';
import { ContextSingleton } from '../utils/context';
import { TimeRange } from '../utils/datetime';
import { parseExportError } from '../utils/export-download';
import { genericMetricsFromTopology, hydrateTopologyMetrics } from '../utils/metrics';
import { AlertsResult, SilencedAlert } from './alert';
import { Field } from './ipfix';
import {
  AggregatedQueryResponse,
  FlowMetricsResult,
  GenericMetric,
  GenericMetricsResult,
  parseStream,
  RecordsResult,
  Stats,
  Status,
  StreamResult,
  TopologyMetrics
} from './query-response';

// OpenShift Console proxy CSRF (double-submit cookie). Required for POST/PUT/PATCH/DELETE
// through /api/proxy/plugin/... — axios defaults look for XSRF-TOKEN / X-XSRF-TOKEN.
axios.defaults.xsrfCookieName = 'csrf-token';
axios.defaults.xsrfHeaderName = 'X-CSRFToken';

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') {
    return undefined;
  }
  const match = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export const getFlowRecords = (params: FlowQuery): Promise<RecordsResult> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/loki/flow/records', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    const aggQR: AggregatedQueryResponse = r.data;
    return {
      records: (aggQR.result as StreamResult[]).flatMap(r => parseStream(r)),
      stats: aggQR.stats
    };
  });
};

export const getAlerts = (match?: string): Promise<AlertsResult> => {
  let url = `${ContextSingleton.getBaseUrl(true)}/api/prometheus/api/v1/rules?type=alert`;
  if (match !== undefined) {
    url += `&${encodeURIComponent('match[]')}=${encodeURIComponent('{' + match + '}')}`;
  }
  return axios.get(url).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

// Narrows the rules fetch to one or more Prometheus rule groups. OVN platform alerts carry no
// filterable label (only the universal prometheus/severity), and the rules endpoint does not
// match on __name__, so filtering by rule group is the only way to avoid pulling every rule.
// Note: OpenShift's thanos-querier AND-s multiple match[] selectors within one request, but
// repeated rule_group[] params are OR-ed, so several groups can be requested at once. This must
// still stay a separate request rather than being combined with a match[] fetch.
export const getAlertsByRuleGroup = (ruleGroups: string | readonly string[]): Promise<AlertsResult> => {
  const groups = Array.isArray(ruleGroups) ? ruleGroups : [ruleGroups];
  const groupKeyEnc = encodeURIComponent('rule_group[]');
  const query = groups.map(g => `${groupKeyEnc}=${encodeURIComponent(g)}`).join('&');
  const url = `${ContextSingleton.getBaseUrl(true)}/api/prometheus/api/v1/rules?type=alert&${query}`;
  return axios.get(url).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

// Alertmanager filters match silence matcher definitions, not alert labels. Broad silences
// (e.g. by alertname only) can still suppress OVN alerts whose prometheus label lives on
// PrometheusRule metadata rather than on the alert itself, so we fetch all active silences.
export const getAllSilencedAlerts = (): Promise<SilencedAlert[]> => {
  return axios.get(`${ContextSingleton.getBaseUrl(true)}/api/alertmanager/api/v2/silences`).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getSilencedAlerts = (match: string): Promise<SilencedAlert[]> => {
  return axios.get(`${ContextSingleton.getBaseUrl(true)}/api/alertmanager/api/v2/silences?filter=${match}`).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getRecordingRules = (match: string): Promise<AlertsResult> => {
  const matchKeyEnc = encodeURIComponent('match[]');
  const matchValEnc = encodeURIComponent('{' + match + '}');
  return axios
    .get(`${ContextSingleton.getBaseUrl(true)}/api/prometheus/api/v1/rules?type=record&${matchKeyEnc}=${matchValEnc}`)
    .then(r => {
      if (r.status >= 400) {
        throw new Error(`${r.statusText} [code=${r.status}]`);
      }
      return r.data;
    });
};

export const queryPrometheusMetric = (query: string): Promise<unknown> => {
  const queryEnc = encodeURIComponent(query);
  return axios.get(`${ContextSingleton.getBaseUrl(true)}/api/prometheus/api/v1/query?query=${queryEnc}`).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getExportFlowsURL = (
  q: StructuredFlowQuery,
  options?: { format?: ExportApiFormat; columns?: string[] }
): string => {
  const params = structuredToRawQuery(q);
  const exportQuery = buildExportQuery(params, options);
  return `${ContextSingleton.getBaseUrl()}/api/loki/export?${exportQuery}`;
};

export const exportFlows = (
  q: StructuredFlowQuery,
  options: { format: ExportApiFormat; columns?: string[] }
): Promise<Blob> => {
  return axios
    .get(getExportFlowsURL(q, options), { responseType: 'blob', validateStatus: () => true })
    .then(async r => {
      if (r.status >= 400) {
        throw new Error(await parseExportError(r.data, r.status, r.statusText));
      }
      return r.data;
    });
};

export const exportMetricsReport = (request: MetricsExportRequest): Promise<Blob> => {
  // Console plugin proxy requires X-CSRFToken matching the csrf-token cookie on POST.
  const csrfToken = getCookie('csrf-token');
  return axios
    .post(ContextSingleton.getBaseUrl() + '/api/flow/metrics/export', request, {
      responseType: 'blob',
      validateStatus: () => true,
      headers: csrfToken ? { 'X-CSRFToken': csrfToken } : undefined
    })
    .then(async r => {
      if (r.status >= 400) {
        throw new Error(await parseExportError(r.data, r.status, r.statusText));
      }
      return r.data;
    });
};

export const getRole = (): Promise<string> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/role').then(r => {
    return r.data;
  });
};

export const getStatus = (tenant?: string): Promise<Status> => {
  const params = { tenant: tenant };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/status', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getClusters = (tenant?: string): Promise<string[]> => {
  const params = { tenant: tenant };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/resources/clusters', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getUDNs = (tenant?: string): Promise<string[]> => {
  const params = { tenant: tenant };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/resources/udns', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getZones = (tenant?: string): Promise<string[]> => {
  const params = { tenant: tenant };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/resources/zones', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getNamespaces = (tenant?: string): Promise<string[]> => {
  const params = { tenant: tenant };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/resources/namespaces', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getResources = (namespace: string, kind: string, tenant?: string): Promise<string[]> => {
  const params = { tenant, namespace, kind };
  return axios.get(ContextSingleton.getBaseUrl() + '/api/resources/names', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getK8SUDNIds = (): Promise<string[]> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/k8s/resources/udnIds').then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

// no-explicit-any disabled: returns unstructured resource from k8s client (TODO: provide a basic typical structure?)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getFlowCollector = (): Promise<any> => {
  return axios
    .get(ContextSingleton.getBaseUrl() + '/api/resources/flowcollector', {})
    .then(r => r.data)
    .catch(err => {
      if (err.response?.data?.message) {
        throw new Error(`${err}: ${err.response.data.message}`);
      }
      throw err;
    });
};

export const getFlowMetrics = (params: FlowQuery, _range: number | TimeRange): Promise<FlowMetricsResult> => {
  return getFlowMetricsGeneric(params, res => {
    if (res.resultType !== 'topologyMetrics') {
      throw new Error(`unexpected flow metrics resultType ${res.resultType}; expected topologyMetrics`);
    }
    return hydrateTopologyMetrics((res.result as TopologyMetrics[]) || []);
  });
};

export const getFlowGenericMetrics = (
  q: StructuredFlowQuery,
  _range: number | TimeRange
): Promise<GenericMetricsResult> => {
  const params = structuredToRawQuery(q);
  return getFlowMetricsGeneric(params, res => {
    if (res.resultType === 'genericMetrics') {
      return (res.result as GenericMetric[]) || [];
    }
    if (res.resultType === 'topologyMetrics') {
      // Scope aggregates (e.g. app totals) enrich as topologyMetrics; flatten for generic callers.
      return genericMetricsFromTopology(
        hydrateTopologyMetrics((res.result as TopologyMetrics[]) || []),
        (params.aggregateBy || 'app') as Field
      );
    }
    throw new Error(`unexpected flow metrics resultType ${res.resultType}; expected genericMetrics`);
  });
};

const getFlowMetricsGeneric = <T>(
  params: FlowQuery,
  mapper: (raw: AggregatedQueryResponse) => T
): Promise<{ metrics: T; stats: Stats }> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/flow/metrics', { params }).then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    const aggQR: AggregatedQueryResponse = r.data;
    return { metrics: mapper(aggQR), stats: aggQR.stats };
  });
};

export const getConfig = (): Promise<Config> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/frontend-config').then(r => {
    if (r.status >= 400) {
      throw Error(`${r.statusText} [code=${r.status}]`);
    }
    if (!r.data) {
      return defaultConfig;
    }
    console.debug('BuildVersion:', r.data.buildVersion, 'BuildDate:', r.data.buildDate);
    return <Config>{
      buildVersion: r.data.buildVersion,
      buildDate: r.data.buildDate,
      recordTypes: r.data.recordTypes,
      panels: r.data.panels,
      columns: r.data.columns,
      portNaming: {
        enable: r.data.portNaming.enable ?? defaultConfig.portNaming.enable,
        portNames: r.data.portNaming.portNames
          ? new Map(Object.entries(r.data.portNaming.portNames))
          : defaultConfig.portNaming.portNames
      },
      filters: r.data.filters,
      scopes: r.data.scopes,
      quickFilters: r.data.quickFilters,
      alertNamespaces: r.data.alertNamespaces,
      sampling: r.data.sampling,
      features: r.data.features || defaultConfig.features,
      fields: r.data.fields || defaultConfig.fields,
      dataSources: r.data.dataSources || defaultConfig.dataSources,
      promLabels: r.data.promLabels || defaultConfig.promLabels,
      lokiLabels: r.data.lokiLabels || defaultConfig.lokiLabels,
      consoleMode: r.data.consoleMode || defaultConfig.consoleMode,
      maxChunkAgeMs: r.data.maxChunkAgeMs,
      recordingAnnotations: r.data.recordingAnnotations || defaultConfig.recordingAnnotations,
      healthTemplates: r.data.healthTemplates || defaultConfig.healthTemplates
    };
  });
};

export const getLokiReady = (): Promise<string> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/loki/ready').then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getLokiMetrics = (): Promise<string> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/loki/metrics').then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getBuildInfo = (): Promise<unknown> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/loki/buildinfo').then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};

export const getLimits = (): Promise<unknown> => {
  return axios.get(ContextSingleton.getBaseUrl() + '/api/loki/config/limits').then(r => {
    if (r.status >= 400) {
      throw new Error(`${r.statusText} [code=${r.status}]`);
    }
    return r.data;
  });
};
