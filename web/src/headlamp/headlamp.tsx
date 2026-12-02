import { K8s, registerRoute, registerSidebarEntry } from '@kinvolk/headlamp-plugin/lib';
import { useTheme } from '@mui/material/styles';
import { EmptyState, EmptyStateBody } from '@patternfly/react-core';
import { ExclamationCircleIcon } from '@patternfly/react-icons';
import { configure } from 'mobx';
import React from 'react';
import { useTranslation } from 'react-i18next';
import NetflowTrafficParent from '../components/netflow-traffic-parent';
import { ContextSingleton } from '../utils/context';
import { initI18N } from '../utils/init-i18n';
import { DiscoverBackend } from './backend-discovery';
// base-no-reset: Headlamp owns the page shell (sidebar/masthead) via MUI, so we pull in
// PatternFly's design tokens/component styles without its global html/body reset.
import '@patternfly/react-core/dist/styles/base-no-reset.css';
import './headlamp.css';

configure({ isolateGlobalState: true });
ContextSingleton.setStandalone();
initI18N('/plugins/netobserv-plugin/locales/{{lng}}/{{ns}}.json', false);

// Development escape hatch, e.g. a port-forwarded backend:
//   VITE_NETOBSERV_BACKEND_HOST=http://127.0.0.1:9099 npm run headlamp:start
const backendHostOverride: string | undefined = (import.meta as { env?: Record<string, string | undefined> }).env
  ?.VITE_NETOBSERV_BACKEND_HOST;

const overrideClass = 'netobserv-headlamp-root';

export const ClusterNotSelected: React.FC<{}> = () => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  return (
    <EmptyState headingLevel="h2" icon={ExclamationCircleIcon} titleText={t('No cluster selected')}>
      <EmptyStateBody>{t('Select a cluster in Headlamp to use the NetObserv plugin.')}</EmptyStateBody>
    </EmptyState>
  );
};

const usePatternFlyThemeSync = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  React.useEffect(() => {
    document.documentElement.classList.toggle('pf-v6-theme-dark', isDark);
  }, [isDark]);
};

const NetObservRoute = () => {
  const cluster = K8s.useCluster();
  usePatternFlyThemeSync();
  if (backendHostOverride) {
    // Development override: skip discovery entirely.
    ContextSingleton.setHost(backendHostOverride);
    return (
      <div className={overrideClass}>
        <NetflowTrafficParent />
      </div>
    );
  }
  if (!cluster) {
    return (
      <div className={overrideClass}>
        <ClusterNotSelected />
      </div>
    );
  }
  return (
    <div className={overrideClass}>
      <DiscoverBackend cluster={cluster} />
    </div>
  );
};

// useClusterURL defaults to true for both registrations: the route lives under
// /c/:cluster/netobserv, which provides the cluster name for the service proxy URL
// and the user's cluster token to authenticate the proxied calls.
registerRoute({
  path: '/netobserv',
  sidebar: 'netobserv',
  component: NetObservRoute
});

registerSidebarEntry({
  name: 'netobserv',
  label: 'NetObserv',
  url: '/netobserv',
  icon: 'mdi:satellite-variant'
});
