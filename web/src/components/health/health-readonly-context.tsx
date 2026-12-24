import { Bullseye, Content, ContentVariants, EmptyState, Spinner, Title } from '@patternfly/react-core';
import { CheckCircleIcon } from '@patternfly/react-icons';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { HealthDrawerContainer } from './health-drawer-container';
import { getAllHealthItems } from './health-helper';
import { getReadonlyContextDescriptor } from './readonly-context-descriptors';
import { ReadonlyHealthStats } from './readonly-health-helper';
import { RuleDetails } from './rule-details';

/** Sub-tab views of a read-only context: cluster-wide, or grouped by the context grouping. */
export type HealthReadonlyView = 'global' | 'per-group';

export interface HealthReadonlyContextProps {
  contextId: string;
  stats: ReadonlyHealthStats;
  view: HealthReadonlyView;
  isLoading?: boolean;
  isDark: boolean;
}

export const HealthReadonlyContext: React.FC<HealthReadonlyContextProps> = ({
  contextId,
  stats,
  view,
  isLoading,
  isDark
}) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const copy = getReadonlyContextDescriptor(contextId, stats.displayName, t).copy;
  const testPrefix = `health-${contextId}`;
  // e.g. health-ovn-nodes-healthy / health-bgp-peers-healthy
  const groupsTestId = stats.grouping.kind === 'peer' ? 'peers-healthy' : 'nodes-healthy';
  const globalItems = getAllHealthItems(stats.global);
  const hasGroupItems = stats.groups.some(s => getAllHealthItems(s).length > 0);

  if (isLoading) {
    return (
      <Bullseye data-test={`${testPrefix}-loading`}>
        <Spinner size="lg" aria-label={copy.loadingLabel} />
      </Bullseye>
    );
  }

  if (!stats.available) {
    return (
      <EmptyState data-test={`${testPrefix}-unavailable`} titleText={copy.unavailableTitle} headingLevel="h2">
        {copy.unavailableBody}
      </EmptyState>
    );
  }

  if (view === 'global') {
    if (globalItems.length === 0) {
      return (
        <Bullseye>
          <EmptyState
            data-test={`${testPrefix}-global-healthy`}
            titleText={<Title headingLevel="h2">{copy.globalHealthyTitle}</Title>}
            icon={CheckCircleIcon}
          />
        </Bullseye>
      );
    }

    return (
      <div className="health-readonly-content" data-test={`${testPrefix}-content`}>
        <Content component={ContentVariants.h3}>{copy.globalSectionTitle}</Content>
        <RuleDetails kind={'Global'} resourceHealth={stats.global} />
      </div>
    );
  }

  if (!hasGroupItems) {
    return (
      <Bullseye>
        <EmptyState
          data-test={`${testPrefix}-${groupsTestId}`}
          titleText={<Title headingLevel="h2">{copy.groupsHealthyTitle}</Title>}
          icon={CheckCircleIcon}
        />
      </Bullseye>
    );
  }

  return (
    <div className="health-readonly-content" data-test={`health-${contextId}-content`}>
      <HealthDrawerContainer
        title={copy.groupsSectionTitle}
        stats={stats.groups}
        kind={stats.grouping.superKind}
        isDark={isDark}
      />
    </div>
  );
};
