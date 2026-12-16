import {
  Card,
  CardBody,
  CardFooter,
  CardTitle,
  Flex,
  Label,
  List,
  ListItem,
  Spinner,
  Tooltip
} from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { HealthColorSquare } from '../components/health/health-color-square';
import { fetchNetworkHealth } from '../components/health/health-fetcher';
import { formatHealthScore, getSeverityColor } from '../components/health/health-helper';
import { loadConfig } from '../utils/config';
import { ContextSingleton } from '../utils/context';
import { Link } from '../utils/url';
import { getNamespaceHealth } from './networking-actions';
import { getScopeNamespace, type NetworkingScope } from './networking-scope';

const severityOrder = { critical: 0, warning: 1, info: 2 };

const HealthPreview: React.FC<NetworkingScope> = ({ namespace, resource }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const target = getScopeNamespace({ namespace, resource });
  const [health, setHealth] = React.useState<ReturnType<typeof getNamespaceHealth> | null>();

  React.useEffect(() => {
    if (!target) return;
    let active = true;
    setHealth(undefined);

    void loadConfig()
      .then(({ config, error }) => {
        if (error) throw error;
        return fetchNetworkHealth(config.recordingAnnotations || {});
      })
      .then(({ healthItems }) => {
        if (active) {
          const summary = getNamespaceHealth(healthItems, target);
          summary.issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
          setHealth(summary);
        }
      })
      .catch(() => {
        if (active) setHealth(null);
      });

    return () => {
      active = false;
    };
  }, [target]);

  if (!target) return null;
  const href = ContextSingleton.getUrl('network-health', `?${new URLSearchParams({ healthNamespace: `"${target}"` })}`);
  return (
    <Card isCompact>
      <CardTitle>{t('Network Health')}</CardTitle>
      <CardBody>
        {health === undefined ? (
          <Spinner size="md" aria-label={t('Loading network health')} />
        ) : health === null ? (
          t('Health preview is unavailable')
        ) : (
          <>
            <Flex
              alignItems={{ default: 'alignItemsCenter' }}
              justifyContent={{ default: 'justifyContentSpaceBetween' }}
            >
              <span>
                {t('{{count}} active issues in {{namespace}}', { count: health.issues.length, namespace: target })}
              </span>
              <Tooltip
                content={
                  <>
                    {t('Weighted average across {{count}} active rules', { count: health.details.length })}
                    <br />
                    {t('Includes namespace and workload rules.')}
                  </>
                }
              >
                <span tabIndex={0}>
                  {t('Score')} <strong>{formatHealthScore(health.score)}</strong>
                </span>
              </Tooltip>
            </Flex>
            {health.issues.length > 0 && (
              <List isPlain>
                {health.issues.slice(0, 3).map((issue, index) => (
                  <ListItem key={`${issue.ruleName}-${index}`}>
                    <HealthColorSquare item={issue} />
                    <Label color={getSeverityColor(issue.severity)} isCompact>
                      {t(issue.severity)}
                    </Label>{' '}
                    {issue.summary || issue.ruleName}
                  </ListItem>
                ))}
              </List>
            )}
          </>
        )}
      </CardBody>
      {href && (
        <CardFooter>
          <Link to={href}>{t('View network health')}</Link>
        </CardFooter>
      )}
    </Card>
  );
};

export default HealthPreview;
