import { Rule } from '@openshift-console/dynamic-plugin-sdk';
import { Alert, AlertActionCloseButton, AlertActionLink, Content, ContentVariants } from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { ContextSingleton } from '../../utils/context';
import { flowCollectorPath, useNavigate } from '../../utils/url';
import './banner.css';

export interface AlertBannerProps {
  rule: Rule;
  onDelete: () => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ rule, onDelete }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const navigate = useNavigate();

  const alertPath = ContextSingleton.getUrl(
    'monitoring-alerts',
    `/${rule.id}?alertname=${rule.name}&app=${rule.labels.app}&severity=${rule.labels.severity}`
  );
  const dashboardPath = ContextSingleton.getUrl('monitoring-dashboards', '/grafana-dashboard-netobserv-health');
  const statusPath = flowCollectorPath('status');
  return (
    <div className="netobserv-alert">
      <Alert
        title={rule.name}
        isInline={true}
        variant="danger"
        actionClose={<AlertActionCloseButton onClose={onDelete} />}
        actionLinks={
          <React.Fragment>
            {alertPath && (
              <AlertActionLink onClick={() => navigate(alertPath)}>{t('View alert details')}</AlertActionLink>
            )}
            {dashboardPath && (
              <AlertActionLink onClick={() => navigate(dashboardPath)}>{t('View health dashboard')}</AlertActionLink>
            )}
            {statusPath && (
              <AlertActionLink onClick={() => navigate(statusPath)}>{t('View FlowCollector status')}</AlertActionLink>
            )}
          </React.Fragment>
        }
      >
        <Content>
          <Content component={ContentVariants.p}>
            {!!rule.annotations.description ? rule.annotations.description : ''}
          </Content>
        </Content>
      </Alert>
    </div>
  );
};

export default AlertBanner;
