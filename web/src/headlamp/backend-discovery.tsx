import { ApiProxy } from '@kinvolk/headlamp-plugin/lib';
import { Bullseye, EmptyState, EmptyStateBody, Spinner } from '@patternfly/react-core';
import { ExclamationCircleIcon } from '@patternfly/react-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import NetflowTrafficParent from '../components/netflow-traffic-parent';
import { ContextSingleton } from '../utils/context';

const flowCollectorPath = '/apis/flows.netobserv.io/v1beta2/flowcollectors/cluster';
const deployedNamespaceAnnotation = 'flows.netobserv.io/flowcollectorcontroller-namespace';
const backendService = 'netobserv-plugin';
const defaultBackendPort = 9001;

// Minimal shape of the FlowCollector fields used for discovery.
interface FlowCollector {
  metadata?: { annotations?: Record<string, string> };
  spec?: {
    namespace?: string;
    consolePlugin?: { enable?: boolean; advanced?: { port?: number } };
  };
  status?: { namespace?: string };
}

interface BackendConfig {
  namespace: string;
  port: number;
}

type DiscoveryErrorKind = 'forbidden' | 'not-found' | 'not-reconciled' | 'disabled' | 'error';

class BackendDiscoveryError extends Error {
  kind: DiscoveryErrorKind;

  constructor(kind: DiscoveryErrorKind, message?: string) {
    super(message);
    this.kind = kind;
  }
}

// One discovery per cluster per page load; failures are not cached, so revisiting the
// page retries.
const discoveryCache = new Map<string, Promise<BackendConfig>>();

function discoverBackendConfig(cluster: string): Promise<BackendConfig> {
  let discovery = discoveryCache.get(cluster);
  if (!discovery) {
    discovery = ApiProxy.clusterRequest(flowCollectorPath, { cluster })
      .then((fc: FlowCollector) => {
        if (fc?.spec?.consolePlugin?.enable === false) {
          throw new BackendDiscoveryError('disabled');
        }
        const namespace = fc?.metadata?.annotations?.[deployedNamespaceAnnotation];
        if (!namespace) {
          throw new BackendDiscoveryError('not-reconciled');
        }
        return { namespace, port: fc?.spec?.consolePlugin?.advanced?.port ?? defaultBackendPort };
      })
      .catch((err: Error & { status?: number }) => {
        if (!(err instanceof BackendDiscoveryError)) {
          if (err.status === 404) {
            throw new BackendDiscoveryError('not-found');
          }
          if (err.status === 403 || err.status === 401) {
            throw new BackendDiscoveryError('forbidden', err.message);
          }
          throw new BackendDiscoveryError('error', err.message);
        }
        throw err;
      });
    // Do not cache failures
    discovery.catch(() => discoveryCache.delete(cluster));
    discoveryCache.set(cluster, discovery);
  }
  return discovery;
}

interface DiscoverBackendProps {
  cluster: string;
}

export const DiscoverBackend: React.FC<DiscoverBackendProps> = ({ cluster }) => {
  const [config, setConfig] = React.useState<BackendConfig>();
  const [error, setError] = React.useState<BackendDiscoveryError>();

  React.useEffect(() => {
    let cancelled = false;
    discoverBackendConfig(cluster)
      .then(cfg => {
        if (!cancelled) {
          setConfig(cfg);
        }
      })
      .catch((err: BackendDiscoveryError) => {
        if (!cancelled) {
          setError(err);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [cluster]);

  if (error !== undefined) {
    return <DiscoveryErrorState error={error} />;
  }

  if (config === undefined) {
    return (
      <Bullseye>
        <Spinner size="xl" />
      </Bullseye>
    );
  }

  const host = `/clusters/${cluster}/api/v1/namespaces/${config.namespace}/services/http:${backendService}:${config.port}/proxy`;
  ContextSingleton.init('headlamp-plugin', host);
  return <NetflowTrafficParent />;
};

const DiscoveryErrorState: React.FC<{ error: BackendDiscoveryError }> = ({ error }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  switch (error.kind) {
    case 'forbidden':
      return (
        <DiscoveryError
          title={t('Cannot read the FlowCollector')}
          body={t(
            'Locating the NetObserv backend requires the "get flowcollectors" permission, ' +
              'which is also required by the OpenShift Console plugin status display. ' +
              'Ask your administrator to grant it. ({{error}})',
            { error: error.message }
          )}
        />
      );
    case 'not-found':
      return (
        <DiscoveryError
          title={t('NetObserv is not deployed on this cluster')}
          body={t(
            'No FlowCollector resource was found. Deploy the NetObserv operator and create ' +
              'a FlowCollector to collect and visualize network flows.'
          )}
        />
      );
    case 'not-reconciled':
      return (
        <DiscoveryError
          title={t('NetObserv backend is not deployed yet')}
          body={t(
            'The FlowCollector does not report a deployment namespace yet. Wait for the ' +
              'NetObserv operator to complete its reconciliation, then reload this page.'
          )}
        />
      );
    case 'disabled':
      return (
        <DiscoveryError
          title={t('NetObserv console plugin is disabled')}
          body={t(
            'The FlowCollector has spec.consolePlugin.enable set to false, so the backend ' +
              'is not deployed. Enable it to use the NetObserv plugin.'
          )}
        />
      );
    default:
      return (
        <DiscoveryError
          title={t('Cannot locate the NetObserv backend')}
          body={t('An error occurred while reading the FlowCollector resource: {{error}}', {
            error: error.message
          })}
        />
      );
  }
};

const DiscoveryError: React.FC<{ title: string; body: string }> = ({ title, body }) => {
  return (
    <EmptyState headingLevel="h2" icon={ExclamationCircleIcon} titleText={title}>
      <EmptyStateBody>{body}</EmptyStateBody>
    </EmptyState>
  );
};
