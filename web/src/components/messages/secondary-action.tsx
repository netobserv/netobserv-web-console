import { Button, EmptyStateActions } from '@patternfly/react-core';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Config } from '../../model/config';
import { ContextSingleton } from '../../utils/context';
import { Link } from '../../utils/url';

type ButtonLinkProps = Omit<React.ComponentProps<typeof Link>, 'to'>;

const FlowCollectorLink: React.FC<ButtonLinkProps> = props => {
  const flowCollectorPath = ContextSingleton.getUrl('flowcollector-instance');
  return <Link {...props} target="_blank" to={{ pathname: `${flowCollectorPath}` }} />;
};

const HealthDashboardLink: React.FC<ButtonLinkProps> = props => {
  const monitoringPath = ContextSingleton.getUrl('monitoring-dashboards');
  return <Link {...props} target="_blank" to={{ pathname: `${monitoringPath}/grafana-dashboard-netobserv-health` }} />;
};

export interface EmptyProps {
  resetDefaultFilters?: (c?: Config) => void;
  clearFilters?: () => void;
  showMetrics?: () => void;
  showBuildInfo?: () => void;
  showConfigLimits?: () => void;
}

export const SecondaryAction: React.FC<EmptyProps> = ({
  resetDefaultFilters,
  clearFilters,
  showMetrics,
  showBuildInfo,
  showConfigLimits
}) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const flowCollectorPath = ContextSingleton.getUrl('flowcollector-instance');
  const monitoringPath = ContextSingleton.getUrl('monitoring-dashboards');

  return (
    <>
      <EmptyStateActions>
        {flowCollectorPath && (
          <Button variant="link" component={FlowCollectorLink} data-test="flowcollector-link">
            {t('Show FlowCollector CR')}
          </Button>
        )}
        {monitoringPath && (
          <Button variant="link" component={HealthDashboardLink} data-test="health-dashboard-link">
            {t('Show health dashboard')}
          </Button>
        )}
        {clearFilters && (
          <Button id="clear-all-filters" onClick={() => clearFilters()} variant="link">
            {t('Clear all filters')}
          </Button>
        )}
        {resetDefaultFilters && (
          <Button id="reset-filters" onClick={() => resetDefaultFilters()} variant="link">
            {t('Reset defaults filters')}
          </Button>
        )}
        {showMetrics && (
          <Button id="show-metrics" onClick={() => showMetrics()} variant="link">
            {t('Show metrics')}
          </Button>
        )}
        {showBuildInfo && (
          <Button id="show-build-info" onClick={() => showBuildInfo()} variant="link">
            {t('Show build info')}
          </Button>
        )}
        {showConfigLimits && (
          <Button id="show-config-limits" onClick={() => showConfigLimits()} variant="link">
            {t('Show configuration limits')}
          </Button>
        )}
      </EmptyStateActions>
    </>
  );
};

export default SecondaryAction;
