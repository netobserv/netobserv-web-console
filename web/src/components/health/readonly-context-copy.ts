import { TFunction } from 'i18next';
import { ReadonlyGrouping } from './readonly-health-helper';

export type ReadonlyContextCopy = {
  summaryLabel: string;
  sectionDetails: string;
  globalHealthyTitle: string;
  globalSectionTitle: string;
  groupsHealthyTitle: string;
  groupsSectionTitle: string;
  unavailableTitle: string;
  unavailableBody: string;
  loadingLabel: string;
};

/** Generic, display-name driven copy for any read-only alerts context tab. */
export const buildGenericReadonlyCopy = (
  displayName: string,
  t: TFunction,
  grouping: ReadonlyGrouping = { kind: 'node', labelKeys: [], superKind: 'Node' }
): ReadonlyContextCopy => {
  const title = displayName;
  // Static t() keys per grouping kind so i18next-parser extracts them all.
  const groupsHealthyTitle =
    grouping.kind === 'peer'
      ? t('No {{title}} alerts per peer', { title })
      : t('No {{title}} alerts per node', { title });
  const groupsSectionTitle =
    grouping.kind === 'peer' ? t('{{title}} alerts per peer', { title }) : t('{{title}} alerts per node', { title });
  return {
    summaryLabel: t('{{title}} alerts', { title }),
    sectionDetails: t('Managed by {{title}}. Not included in the NetObserv health score.', { title }),
    globalHealthyTitle: t('No cluster-wide {{title}} alerts', { title }),
    globalSectionTitle: t('Cluster-wide {{title}} alerts', { title }),
    groupsHealthyTitle,
    groupsSectionTitle,
    unavailableTitle: t('{{title}} alerts unavailable', { title }),
    unavailableBody: t('No {{title}} health alerts were found on this cluster.', { title }),
    loadingLabel: t('Loading {{title}} alerts', { title })
  };
};
