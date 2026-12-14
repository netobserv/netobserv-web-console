import { Card, CardBody, CardFooter, CardTitle, Content, Spinner } from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { TopologyMetrics } from '../api/query-response';
import { getRole } from '../api/routes';
import { TruncateLength } from '../components/dropdowns/truncate-dropdown';
import { MetricsGraph } from '../components/metrics/metrics-graph';
import { FilterCompare } from '../model/filters';
import { getFetchFunctions } from '../utils/back-and-forth';
import { loadConfig } from '../utils/config';
import { computeStepInterval } from '../utils/datetime';
import { checkFilterAvailable, findFilter, getFilterDefinitions } from '../utils/filter-definitions';
import { sumMetrics } from '../utils/metrics';
import { toNamedMetric } from '../utils/metrics-helper';
import { isScopeAvailable } from '../utils/scopes';
import { Link } from '../utils/url';
import { getScopedTrafficURL, getTrafficScope } from './networking-actions';
import { getScopeNamespace, type NetworkingScope } from './networking-scope';

const PREVIEW_SECONDS = 300;
const PREVIEW_LIMIT = 5;

type Preview = { href?: string; metrics?: TopologyMetrics[] };

const TrafficPreview: React.FC<NetworkingScope> = ({
  agentIPs,
  backendServices,
  namespace,
  networkNames,
  resource
}) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const chartId = React.useId();
  const { kind, name, namespace: resourceNamespace } = resource ?? {};
  const isBackend = kind === 'Route' || kind === 'Ingress';
  const isWorkloadOwner = ['Deployment', 'ReplicaSet', 'StatefulSet', 'DaemonSet', 'Job', 'CronJob'].includes(
    kind ?? ''
  );
  const scopedNamespace = getScopeNamespace({ namespace, resource });
  const [preview, setPreview] = React.useState<Preview>();

  React.useEffect(() => {
    let active = true;
    setPreview(undefined);
    const scope = {
      agentIPs,
      backendServices,
      namespace,
      networkNames,
      resource: kind && name ? { kind, name, namespace: resourceNamespace } : undefined
    };
    const fallback = getTrafficScope(scope, []);
    let href = fallback?.dataSource ? undefined : getScopedTrafficURL(scope, fallback);

    void loadConfig()
      .then(async ({ config, error }) => {
        const filter = getTrafficScope(scope, config.features);
        if (error || !filter) return { href };
        const definitions = getFilterDefinitions(config.filters, config.columns, t);
        const dataSource = filter.dataSource ?? 'auto';
        const hasLoki = config.dataSources.includes('loki');
        if (dataSource === 'loki' && !hasLoki) return {};
        const list = filter.filters.flatMap(({ id, value }) => {
          const def = findFilter(definitions, id);
          return def && checkFilterAvailable(def, config, dataSource)
            ? [{ def, compare: FilterCompare.equal, values: value.split(',').map(v => ({ v })) }]
            : [];
        });
        if (list.length !== filter.filters.length) return {};
        if (filter.filters.some(({ id }) => id === 'src_network')) {
          const destination = findFilter(definitions, 'dst_network');
          if (!destination || !checkFilterAvailable(destination, config, dataSource)) return {};
        }
        href = getScopedTrafficURL(scope, filter);
        const resourceScope = config.scopes.find(scope => scope.id === 'resource');
        const recordType = config.recordTypes.includes('flowLog') ? 'flowLog' : config.recordTypes[0];
        if (
          (!hasLoki && !config.dataSources.includes('prom')) ||
          !resourceScope ||
          !isScopeAvailable(resourceScope, config.features, config.promLabels, config.columns, !hasLoki) ||
          !recordType ||
          !active
        ) {
          return { href };
        }
        const role = await getRole();
        const tenant = role === 'dev' ? getScopeNamespace(scope) : undefined;
        if (!active || (role === 'dev' && !tenant)) return { href };
        const { rateIntervalSeconds, stepSeconds } = computeStepInterval(PREVIEW_SECONDS);
        const { metrics } = await getFetchFunctions(definitions, config.scopes).getMetrics(
          {
            structuredFilters: { list, match: filter.match },
            dataSource,
            packetLoss: 'all',
            recordType,
            timeRange: PREVIEW_SECONDS,
            rateInterval: `${rateIntervalSeconds}s`,
            step: `${stepSeconds}s`,
            limit: PREVIEW_LIMIT,
            aggregateBy: 'resource',
            type: 'Bytes',
            function: 'rate',
            tenant
          },
          PREVIEW_SECONDS
        );
        const connections = sumMetrics([], metrics, stepSeconds)
          .filter(metric => metric.stats.max > 0)
          .sort((a, b) => b.stats.avg - a.stats.avg);
        return { href, metrics: connections.slice(0, PREVIEW_LIMIT) };
      })
      .then(result => {
        if (active) setPreview(result);
      })
      .catch(() => {
        if (active) setPreview({ href });
      });

    return () => {
      active = false;
    };
  }, [agentIPs, backendServices, kind, name, namespace, networkNames, resourceNamespace, t]);

  return (
    <Card isCompact>
      <CardTitle>{isBackend ? t('Backend Service traffic') : t('Network Traffic')}</CardTitle>
      <CardBody>
        {isBackend && (
          <Content component="small">{t('Includes all traffic to the configured backend Services.')}</Content>
        )}
        {isWorkloadOwner && <Content component="small">{t('Traffic for {{kind}} {{name}}', { kind, name })}</Content>}
        {!preview ? (
          <Spinner size="md" aria-label={t('Loading traffic preview')} />
        ) : preview.metrics?.length ? (
          <>
            <Content component="small">{t('Last 5 minutes')}</Content>
            <MetricsGraph
              id={chartId}
              metricType="Bytes"
              metricFunction="rate"
              metrics={preview.metrics.map(metric => {
                const includeNamespace =
                  !scopedNamespace ||
                  metric.source.namespace !== scopedNamespace ||
                  metric.destination.namespace !== scopedNamespace;
                return toNamedMetric(t, metric, TruncateLength.S, includeNamespace, true);
              })}
              limit={PREVIEW_LIMIT}
              showArea
              showScatter
              smallerTexts
              tooltipsTruncate={false}
              showLegend
              compact
            />
          </>
        ) : preview.metrics ? (
          t('No flows in the last 5 minutes')
        ) : (
          t('Traffic preview is unavailable')
        )}
      </CardBody>
      {preview?.href && (
        <CardFooter>
          <Link to={preview.href}>{t('View network traffic')}</Link>
        </CardFooter>
      )}
    </Card>
  );
};

export default TrafficPreview;
