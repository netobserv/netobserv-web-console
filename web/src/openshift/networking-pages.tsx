import { ActionServiceProvider, useResolvedExtensions } from '@openshift-console/dynamic-plugin-sdk';
import type { CodeRef, Extension } from '@openshift-console/dynamic-plugin-sdk/lib/types';
import { Stack, StackItem } from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ConfigurationActions,
  ConfigurationActionsContext,
  DrawerTabsContext,
  DrawerTabsProps
} from '../components/drawer-extensions';
import NetworkHealth from '../components/health/network-health';
import NetflowTrafficParent from '../components/netflow-traffic-parent';
import { Link } from '../utils/url';
import { useFillViewportBelow } from '../utils/use-fill-viewport-below';
import { getScopeNamespace, NETOBSERV_LINKS, NetworkingScope } from './networking-scope';

const CONFIGURATION_PANEL = 'networking.topology/configuration-panel';
const DRAWER_TAB = 'netobserv.drawer/tab';

type ConfigurationPanel = Extension<
  typeof CONFIGURATION_PANEL,
  { component: CodeRef<React.ComponentType<NetworkingScope>>; kinds: string[]; supportsNamespace?: boolean }
>;

type DrawerTabExtension = Extension<
  typeof DRAWER_TAB,
  {
    id: string;
    title: string;
    component: CodeRef<React.ComponentType<NetworkingScope>>;
    kinds?: string[];
    requiresNamespace?: boolean;
  }
>;

const isConfigurationPanel = (extension: Extension): extension is ConfigurationPanel =>
  extension.type === CONFIGURATION_PANEL;

const isDrawerTab = (extension: Extension): extension is DrawerTabExtension => extension.type === DRAWER_TAB;

const ConsoleConfigurationActions: NonNullable<React.ContextType<typeof ConfigurationActionsContext>> = ({
  scope,
  children
}) => (
  <ActionServiceProvider context={{ [NETOBSERV_LINKS]: scope }}>
    {({ actions }) =>
      children(
        actions.flatMap(({ cta, disabled, id, label }) =>
          typeof cta === 'object' && !disabled && cta.href ? [{ id, name: label, url: cta.href }] : []
        )
      )
    }
  </ActionServiceProvider>
);

const ConsoleDrawerTabs: React.FC<DrawerTabsProps> = ({ children, scope }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const [panels] = useResolvedExtensions(isConfigurationPanel);
  const [extensions] = useResolvedExtensions(isDrawerTab);
  if (!scope) return children([]);

  const kind = scope.resource?.kind;
  const namespace = getScopeNamespace(scope);
  const matchingPanels = panels.filter(
    ({ properties }) => (kind && properties.kinds.includes(kind)) || (properties.supportsNamespace && namespace)
  );
  const tabs = extensions.flatMap(({ properties: { id, title, component: TabContent, kinds, requiresNamespace } }) =>
    (!kinds || (kind && kinds.includes(kind))) && (!requiresNamespace || namespace)
      ? [{ id: `extension:${id}`, title, content: <TabContent {...scope} /> }]
      : []
  );

  return (
    <ConfigurationActions scope={scope}>
      {links =>
        children([
          ...(matchingPanels.length || links.length
            ? [
                {
                  id: 'configuration',
                  title: t('Configuration'),
                  content: (
                    <Stack hasGutter>
                      {matchingPanels.map(({ properties: { component: Panel } }, index) => (
                        <StackItem key={index}>
                          <Panel {...scope} />
                        </StackItem>
                      ))}
                      {links.map(({ id, name, url }) => (
                        <StackItem key={id}>
                          <Link to={url}>{name}</Link>
                        </StackItem>
                      ))}
                    </Stack>
                  )
                }
              ]
            : []),
          ...tabs
        ])
      }
    </ConfigurationActions>
  );
};

const NetworkingIntegration: React.FC<React.PropsWithChildren> = ({ children }) => (
  <ConfigurationActionsContext.Provider value={ConsoleConfigurationActions}>
    <DrawerTabsContext.Provider value={ConsoleDrawerTabs}>{children}</DrawerTabsContext.Provider>
  </ConfigurationActionsContext.Provider>
);

export const TrafficPage = () => {
  const ref = useFillViewportBelow(true);
  return (
    <NetworkingIntegration>
      <div className="netobserv-console-viewport" ref={ref}>
        <NetflowTrafficParent />
      </div>
    </NetworkingIntegration>
  );
};

export const HealthPage = () => (
  <NetworkingIntegration>
    <NetworkHealth />
  </NetworkingIntegration>
);
