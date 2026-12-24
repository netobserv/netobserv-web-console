import { AccordionContent, AccordionItem, AccordionToggle, Divider } from '@patternfly/react-core';
import { TFunction } from 'i18next';
import * as React from 'react';
import { getRecordValue, Record } from '../../../api/ipfix';

export const getRecordEndpointTitle = (t: TFunction, record: Record, side: 'Src' | 'Dst') => {
  const direction = side === 'Src' ? t('Source') : t('Destination');
  const name = getRecordValue(record, `${side}K8S_Name`) || getRecordValue(record, `${side}Addr`);
  return name ? t('{{name}} ({{direction}})', { name, direction }) : direction;
};

type RecordAccordionGroupProps = React.PropsWithChildren<{
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  testId?: string;
}>;

export const RecordAccordionGroup: React.FC<RecordAccordionGroupProps> = ({
  children,
  isExpanded,
  onToggle,
  testId,
  title
}) => {
  const id = React.useId();
  const contentId = `${id}-content`;

  return (
    <div className="record-group-container" data-test-id={testId}>
      <Divider />
      <AccordionItem isExpanded={isExpanded}>
        <AccordionToggle
          className="borderless-accordion"
          id={id}
          aria-controls={contentId}
          onClick={onToggle}
          data-test-id={testId ? `${testId}-toggle` : undefined}
        >
          {title}
        </AccordionToggle>
        <AccordionContent className="borderless-accordion" id={contentId} aria-labelledby={id}>
          {children}
        </AccordionContent>
      </AccordionItem>
    </div>
  );
};
