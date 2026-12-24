export const NETOBSERV_LINKS = 'netobserv-plugin.networking-links';

export type ResourceIdentity = {
  kind: string;
  name: string;
  namespace?: string;
};

export type NetworkingScope = {
  agentIPs?: string[];
  backendServices?: string[];
  networkNames?: string[];
  namespace?: string;
  resource?: ResourceIdentity;
};

export const getScopeNamespace = ({ namespace, resource }: NetworkingScope) =>
  resource?.kind === 'Namespace' ? resource.name : (resource?.namespace ?? namespace);
