import { Accordion } from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Record } from '../../../api/ipfix';
import { DrawerTab, DrawerTabs } from '../../drawer-extensions';
import { getRecordConfigurationScope } from './configuration-scope';
import { getRecordEndpointTitle, RecordAccordionGroup } from './record-accordion-group';

type RecordDrawerTabsProps = {
  record: Record;
  children: (tabs: DrawerTab[]) => React.ReactNode;
};

type EndpointConfigurationProps = {
  record: Record;
  source?: React.ReactElement;
  destination?: React.ReactElement;
};

const EndpointConfiguration: React.FC<EndpointConfigurationProps> = ({ record, source, destination }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const [selection, setSelection] = React.useState<'Src' | 'Dst' | null>();
  const expanded = selection === undefined ? (source ? 'Src' : 'Dst') : selection;
  const endpoints = [
    { side: 'Src', configuration: source },
    { side: 'Dst', configuration: destination }
  ] as const;

  return (
    <Accordion asDefinitionList={false}>
      {endpoints.map(({ side, configuration }) => {
        if (!configuration) return null;
        const isExpanded = expanded === side;
        return (
          <RecordAccordionGroup
            key={side}
            title={getRecordEndpointTitle(t, record, side)}
            isExpanded={isExpanded}
            onToggle={() => setSelection(isExpanded ? null : side)}
          >
            {isExpanded && configuration}
          </RecordAccordionGroup>
        );
      })}
    </Accordion>
  );
};

const RecordDrawerTabs: React.FC<RecordDrawerTabsProps> = ({ record, children }) => {
  const sourceScope = React.useMemo(() => getRecordConfigurationScope(record, 'Src'), [record]);
  const destinationScope = React.useMemo(() => getRecordConfigurationScope(record, 'Dst'), [record]);
  return (
    <DrawerTabs scope={sourceScope}>
      {source => (
        <DrawerTabs scope={destinationScope}>
          {destination => {
            const tabs = new Map([...source, ...destination].map(tab => [tab.id, tab]));
            return children(
              [...tabs.values()].map(tab => ({
                ...tab,
                content: (
                  <EndpointConfiguration
                    key={record.key}
                    record={record}
                    source={source.find(({ id }) => id === tab.id)?.content}
                    destination={destination.find(({ id }) => id === tab.id)?.content}
                  />
                )
              }))
            );
          }}
        </DrawerTabs>
      )}
    </DrawerTabs>
  );
};

export default RecordDrawerTabs;
