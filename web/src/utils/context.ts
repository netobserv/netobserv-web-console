import { ScopeConfigDef } from '../model/scope';

type RunAs = 'standalone' | 'openshift-console-plugin' | 'headlamp-plugin' | 'mock';
type UrlKey =
  | 'network-traffic'
  | 'network-health'
  | 'health-rule-wizard'
  | 'health-rule-edit-template'
  | 'health-rule-edit-custom'
  | 'flowcollector'
  | 'flowcollector-instance'
  | 'assets'
  | 'monitoring-dashboards'
  | 'monitoring-alerts'
  | 'monitoring-query';

const flowCollectorCurrentVersion = 'v1beta2';

const urlMapping: Record<UrlKey, Partial<Record<RunAs, string>>> = {
  'network-traffic': {
    standalone: '/console-netflow-traffic',
    mock: '/console-netflow-traffic',
    'openshift-console-plugin': '/netflow-traffic',
    'headlamp-plugin': '/console-netflow-traffic'
  },
  'network-health': {
    standalone: '/console-network-health',
    mock: '/console-network-health',
    'openshift-console-plugin': '/network-health'
  },
  'health-rule-wizard': {
    // Standalone: setup currently unavailable, needs rbac / https://github.com/netobserv/netobserv-operator/issues/2554
    mock: '/console-health-rule-wizard',
    'openshift-console-plugin': '/network-health/rules/setup'
  },
  'health-rule-edit-template': {
    // Standalone: setup currently unavailable, needs rbac / https://github.com/netobserv/netobserv-operator/issues/2554
    mock: '/console-health-rule-wizard',
    'openshift-console-plugin': '/network-health/rules/template'
  },
  'health-rule-edit-custom': {
    // Standalone: setup currently unavailable, needs rbac / https://github.com/netobserv/netobserv-operator/issues/2554
    mock: '/console-health-rule-wizard',
    'openshift-console-plugin': '/network-health/rules/ns'
  },
  flowcollector: {
    mock: `/k8s/cluster/flows.netobserv.io~${flowCollectorCurrentVersion}~FlowCollector`,
    'openshift-console-plugin': `/k8s/cluster/flows.netobserv.io~${flowCollectorCurrentVersion}~FlowCollector`
  },
  'flowcollector-instance': {
    'openshift-console-plugin': `/k8s/cluster/flows.netobserv.io~${flowCollectorCurrentVersion}~FlowCollector/cluster`
  },
  assets: {
    standalone: '/assets',
    mock: '/assets',
    'openshift-console-plugin': '/api/plugins/netobserv-plugin/assets',
    'headlamp-plugin': '/plugins/netobserv-plugin/assets'
  },
  'monitoring-dashboards': {
    'openshift-console-plugin': '/monitoring/dashboards'
  },
  'monitoring-alerts': {
    'openshift-console-plugin': '/monitoring/alerts'
  },
  'monitoring-query': {
    'openshift-console-plugin': '/monitoring/query-browser'
  }
};

export class ContextSingleton {
  private static instance: ContextSingleton;
  private runningAs: RunAs;
  private proxyBaseUrl: string;
  private forcedNamespace?: string;
  private scopes: ScopeConfigDef[] = [];

  private constructor() {
    this.proxyBaseUrl = '';
    this.runningAs = 'standalone';
  }

  public static getInstance(): ContextSingleton {
    if (!ContextSingleton.instance) {
      ContextSingleton.instance = new ContextSingleton();
    }
    return ContextSingleton.instance;
  }

  public static init(runAs: RunAs, proxyBaseUrl?: string) {
    const instance = ContextSingleton.getInstance();
    instance.runningAs = runAs;
    instance.proxyBaseUrl = '';
    if (proxyBaseUrl) {
      instance.proxyBaseUrl = proxyBaseUrl;
    } else if (runAs === 'openshift-console-plugin') {
      instance.proxyBaseUrl = '/api/proxy/plugin/netobserv-plugin/backend';
    }
  }

  public static setForcedNamespace(forcedNamespace?: string) {
    const instance = ContextSingleton.getInstance();
    instance.forcedNamespace = forcedNamespace;
  }

  public static getUrl(key: UrlKey, append: string = ''): string | undefined {
    const instance = ContextSingleton.getInstance();
    const base = urlMapping[key]?.[instance.runningAs];
    return base ? base + append : undefined;
  }

  public static ifUrl(key: UrlKey, ifPresent: (url: string) => void, append: string = '') {
    const path = ContextSingleton.getUrl(key, append);
    if (path !== undefined) {
      ifPresent(path);
    }
  }

  public static isOpenShiftPlugin() {
    return ContextSingleton.getInstance().runningAs === 'openshift-console-plugin';
  }

  public static isMock() {
    return ContextSingleton.getInstance().runningAs === 'mock';
  }

  public static getBaseUrl(isPromProxy: boolean = false) {
    const instance = ContextSingleton.getInstance();
    if (isPromProxy && instance.runningAs === 'openshift-console-plugin') {
      // This is proxied by the console itself, not our backend
      return '';
    }
    return ContextSingleton.getInstance().proxyBaseUrl;
  }

  public static getForcedNamespace() {
    return ContextSingleton.getInstance().forcedNamespace;
  }

  public static setScopes(scps: ScopeConfigDef[]) {
    ContextSingleton.getInstance().scopes = scps;
  }

  public static getScopes() {
    return ContextSingleton.getInstance().scopes;
  }
}
