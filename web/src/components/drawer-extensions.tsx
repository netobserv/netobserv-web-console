import * as React from 'react';
import type { NetworkingScope } from '../openshift/networking-scope';

export type DrawerTab = { id: string; title: React.ReactNode; content: React.ReactElement };

export type DrawerTabsProps = {
  scope?: NetworkingScope;
  children: (tabs: DrawerTab[]) => React.ReactNode;
};

export const DrawerTabsContext = React.createContext<React.ComponentType<DrawerTabsProps> | undefined>(undefined);

export const DrawerTabs: React.FC<DrawerTabsProps> = props => {
  const Tabs = React.useContext(DrawerTabsContext);
  return Tabs && props.scope ? <Tabs {...props} /> : props.children([]);
};

export type ConfigurationActionLink = { id: string; name: React.ReactNode; url: string };

type ConfigurationActionsProps = {
  scope?: NetworkingScope;
  children: (actions: ConfigurationActionLink[]) => React.ReactNode;
};

export const ConfigurationActionsContext = React.createContext<
  React.ComponentType<ConfigurationActionsProps> | undefined
>(undefined);

export const ConfigurationActions: React.FC<ConfigurationActionsProps> = props => {
  const Actions = React.useContext(ConfigurationActionsContext);
  return Actions && props.scope ? <Actions {...props} /> : props.children([]);
};
