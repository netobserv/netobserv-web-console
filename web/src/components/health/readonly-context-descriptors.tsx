import { Content, ContentVariants } from '@patternfly/react-core';
import { TFunction } from 'i18next';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NETOBSERV_CONTEXT_BGP, NETOBSERV_CONTEXT_OVN } from './health-context';
import { buildGenericReadonlyCopy, ReadonlyContextCopy } from './readonly-context-copy';

/**
 * Presentation descriptor for a read-only alerts context tab: the human title, the tab copy
 * and the "info" drawer content. Generic contexts derive everything from their display name;
 * built-in descriptors (currently only the temporary OVN shim) can provide richer, curated copy.
 *
 * Rendering components resolve a descriptor via getReadonlyContextDescriptor() and never branch
 * on a specific context id.
 */
export type ReadonlyContextDescriptor = {
  displayName: string;
  copy: ReadonlyContextCopy;
  scoringTitle: string;
  ScoringInfoContent: React.FC;
};

const SeverityHeading: React.FC<{ colorVar: string; label: string }> = ({ colorVar, label }) => (
  <Content component={ContentVariants.h4}>
    <span style={{ color: `var(${colorVar})` }}>{label}</span>
  </Content>
);

/**
 * Severity and state descriptions shared by every read-only alerts context. These are always
 * Prometheus alerts, so the severity buckets and alert states are identical regardless of the
 * owning component and must not differ between tabs.
 */
const ReadonlySeverityStatesInfo: React.FC = () => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  return (
    <>
      <Content component={ContentVariants.h3}>{t('Severity Levels')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'Alerts are grouped by their Prometheus severity label. Counts in the summary reflect firing, pending, and silenced alerts at each level:'
        )}
      </Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--danger--default" label={t('Critical')} />
      <Content component={ContentVariants.p}>{t('Severe problems requiring immediate attention.')}</Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--warning--default" label={t('Warning')} />
      <Content component={ContentVariants.p}>{t('Moderate issues that should be reviewed.')}</Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--info--default" label={t('Info')} />
      <Content component={ContentVariants.p}>{t('Minor observations worth noting.')}</Content>

      <Content component={ContentVariants.h3}>{t('Alert States')}</Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Firing')}</strong>: {t('Active alert condition - counted in severity totals')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Pending')}</strong>: {t('Condition detected, awaiting confirmation - counted in severity totals')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Silenced')}</strong>:{' '}
        {t('Known issue, temporarily ignored in Alertmanager - still shown here for visibility')}
      </Content>
    </>
  );
};

const GenericScoringInfoContent: React.FC<{ displayName: string }> = ({ displayName }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  return (
    <>
      <Content component={ContentVariants.h3}>{t('What are {{title}} alerts?', { title: displayName })}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'These alerts are contributed by another component and shown for visibility only. They do not contribute to the 0–10 NetObserv health score.'
        )}
      </Content>

      <ReadonlySeverityStatesInfo />

      <Content component={ContentVariants.h3}>{t('Read-only view')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'These alerts cannot be managed from NetObserv. Use the owning component documentation to investigate issues.'
        )}
      </Content>
    </>
  );
};

/** Temporary curated OVN-Kubernetes platform alerts info panel (until CNO ships the health annotation). */
const OvnScoringInfoContent: React.FC = () => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  return (
    <>
      <Content component={ContentVariants.h3}>{t('What are OVN platform alerts?')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          // eslint-disable-next-line max-len
          'These are Prometheus alerts defined and managed by the OpenShift cluster network operator for OVN-Kubernetes. They monitor control plane health, node networking components, and OVN database state.'
        )}
      </Content>

      <Content component={ContentVariants.h3}>{t('Not included in the NetObserv health score')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'Platform alerts are shown for visibility only. They do not contribute to the 0–10 NetObserv health score calculated from NetObserv health rules.'
        )}
      </Content>

      <Content component={ContentVariants.h3}>{t('Severity Levels')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'Alerts are grouped by their Prometheus severity label. Counts in the summary reflect firing, pending, and silenced alerts at each level:'
        )}
      </Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--danger--default" label={t('Critical')} />
      <Content component={ContentVariants.p}>
        {t(
          'Severe platform problems requiring immediate attention, such as a missing OVN control plane or database connectivity loss.'
        )}
      </Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--warning--default" label={t('Warning')} />
      <Content component={ContentVariants.p}>
        {t('Moderate platform issues that should be reviewed, such as elevated database CPU or stale OVN state.')}
      </Content>

      <SeverityHeading colorVar="--pf-t--global--text--color--status--info--default" label={t('Info')} />
      <Content component={ContentVariants.p}>
        {t('Minor platform observations worth noting, such as approaching subnet allocation thresholds.')}
      </Content>

      <Content component={ContentVariants.h3}>{t('Alert States')}</Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Firing')}</strong>: {t('Active alert condition - counted in severity totals')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Pending')}</strong>: {t('Condition detected, awaiting confirmation - counted in severity totals')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('Silenced')}</strong>:{' '}
        {t('Known issue, temporarily ignored in Alertmanager - still shown here for visibility')}
      </Content>

      <Content component={ContentVariants.h3}>{t('How the summary status is determined')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          // eslint-disable-next-line max-len
          'The status message reflects the highest severity with active alerts: critical issues take precedence over warnings, then info. When no alerts are active, the summary reports a healthy platform state.'
        )}
      </Content>

      <Content component={ContentVariants.h3}>{t('Read-only platform view')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'These alerts cannot be managed from NetObserv. Use OpenShift monitoring tools or cluster network operator runbooks to investigate and resolve platform issues.'
        )}
      </Content>
    </>
  );
};

const buildOvnDescriptor = (t: TFunction): ReadonlyContextDescriptor => ({
  displayName: t('OVN'),
  copy: {
    summaryLabel: t('OVN-Kubernetes platform alerts'),
    sectionDetails: t('Managed by the OpenShift cluster network operator. Not included in the NetObserv health score.'),
    globalHealthyTitle: t('No cluster-wide OVN platform alerts'),
    globalSectionTitle: t('Cluster-wide OVN alerts'),
    groupsHealthyTitle: t('No OVN platform alerts per node'),
    groupsSectionTitle: t('OVN alerts per node'),
    unavailableTitle: t('OVN platform alerts unavailable'),
    unavailableBody: t(
      'OpenShift OVN-Kubernetes platform alerts were not found. This tab is available on OpenShift clusters using the OVN-Kubernetes network plugin.'
    ),
    loadingLabel: t('Loading OVN platform alerts')
  },
  scoringTitle: t('Understanding OVN Alerts'),
  ScoringInfoContent: OvnScoringInfoContent
});

/** Temporary curated BGP/BFD session alerts info panel (until bgp-cloud-connector ships contextTab routing). */
const BgpScoringInfoContent: React.FC = () => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  return (
    <>
      <Content component={ContentVariants.h3}>{t('What are BGP/BFD alerts?')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          // eslint-disable-next-line max-len
          'These are Prometheus alerts from bgp-cloud-connector based on frr-k8s metrics. They monitor BGP session state, BFD liveness, prefix advertisement, and peer stability.'
        )}
      </Content>

      <Content component={ContentVariants.h3}>{t('Not included in the NetObserv health score')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'BGP/BFD alerts are shown for visibility only. They do not contribute to the 0–10 NetObserv health score calculated from NetObserv health rules.'
        )}
      </Content>

      <ReadonlySeverityStatesInfo />

      <Content component={ContentVariants.h3}>{t('Alert types')}</Content>

      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BGPSessionDown')}</strong>: {t('A BGP session has been down for more than 1 minute.')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BGPPeerFlapping')}</strong>: {t('A BGP session is flapping (excessive opens in 10 minutes).')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BGPNoPrefixesReceived')}</strong>: {t('An established session has no received prefixes.')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BGPNoPrefixesAnnounced')}</strong>: {t('An established session has no announced prefixes.')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BFDSessionDown')}</strong>: {t('A BFD session has been down for more than 30 seconds.')}
      </Content>
      <Content component="p" className="health-scoring-list-item">
        <strong>{t('BFDPeerFlapping')}</strong>: {t('A BFD session is flapping (excessive down events in 10 minutes).')}
      </Content>

      <Content component={ContentVariants.h3}>{t('Grouping by peer')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          'Alerts are grouped by the peer label from frr-k8s metrics, showing which BGP neighbor is affected. The Global view shows alerts without a specific peer label.'
        )}
      </Content>

      <Content component={ContentVariants.h3}>{t('Read-only view')}</Content>
      <Content component={ContentVariants.p}>
        {t(
          // eslint-disable-next-line max-len
          'These alerts cannot be managed from NetObserv. Use bgp-cloud-connector and frr-k8s documentation to investigate session issues.'
        )}
      </Content>
    </>
  );
};

const buildBgpDescriptor = (t: TFunction): ReadonlyContextDescriptor => ({
  displayName: t('BGP'),
  copy: {
    summaryLabel: t('BGP/BFD session alerts'),
    sectionDetails: t('Managed by bgp-cloud-connector. Not included in the NetObserv health score.'),
    globalHealthyTitle: t('No cluster-wide BGP/BFD alerts'),
    globalSectionTitle: t('Cluster-wide BGP/BFD alerts'),
    groupsHealthyTitle: t('No BGP/BFD alerts per peer'),
    groupsSectionTitle: t('BGP/BFD alerts per peer'),
    unavailableTitle: t('BGP/BFD alerts unavailable'),
    unavailableBody: t(
      // eslint-disable-next-line max-len
      'BGP/BFD session alerts were not found. This tab is available on clusters with bgp-cloud-connector and frr-k8s deployed.'
    ),
    loadingLabel: t('Loading BGP/BFD alerts')
  },
  scoringTitle: t('Understanding BGP/BFD Alerts'),
  ScoringInfoContent: BgpScoringInfoContent
});

/**
 * Built-in descriptors keyed by context id. Currently only the temporary OVN and BGP shims; remove
 * these entries once the owning components ship the netobserv_io_network_health annotation with
 * contextTab routing and can flow through the generic path with their own displayName.
 */
const BUILTIN_DESCRIPTORS: Record<string, (t: TFunction) => ReadonlyContextDescriptor> = {
  [NETOBSERV_CONTEXT_OVN]: buildOvnDescriptor,
  [NETOBSERV_CONTEXT_BGP]: buildBgpDescriptor
};

/** Resolve the presentation descriptor for a read-only alerts context. */
export const getReadonlyContextDescriptor = (
  contextId: string,
  displayName: string,
  t: TFunction
): ReadonlyContextDescriptor => {
  const builder = BUILTIN_DESCRIPTORS[contextId];
  if (builder) {
    return builder(t);
  }
  return {
    displayName,
    copy: buildGenericReadonlyCopy(displayName, t),
    scoringTitle: t('Understanding {{title}} alerts', { title: displayName }),
    // eslint-disable-next-line react/display-name
    ScoringInfoContent: () => <GenericScoringInfoContent displayName={displayName} />
  };
};
