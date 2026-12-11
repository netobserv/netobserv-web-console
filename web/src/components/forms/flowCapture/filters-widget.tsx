import { Button, Checkbox, Divider, FormSelect, FormSelectOption, TextInput } from '@patternfly/react-core';
import { MinusCircleIcon, PlusCircleIcon } from '@patternfly/react-icons';
import { FieldProps, WidgetProps } from '@rjsf/utils';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FieldSet } from '../dynamic-form/fields';
import { FlowCaptureFilter } from './types';

const fields: Array<{ key: keyof FlowCaptureFilter; label: string }> = [
  { key: 'cidr', label: 'IP CIDR' },
  { key: 'protocol', label: 'Protocol' },
  { key: 'sourcePort', label: 'Source port' },
  { key: 'sourcePortRange', label: 'Source port range' },
  { key: 'sourcePorts', label: 'Source ports' },
  { key: 'destPort', label: 'Destination port' },
  { key: 'destPortRange', label: 'Destination port range' },
  { key: 'destPorts', label: 'Destination ports' },
  { key: 'port', label: 'Port' },
  { key: 'portRange', label: 'Port range' },
  { key: 'ports', label: 'Ports' },
  { key: 'icmpType', label: 'ICMP type' },
  { key: 'icmpCode', label: 'ICMP code' },
  { key: 'peerIP', label: 'Peer IP' },
  { key: 'peerCIDR', label: 'Peer CIDR' },
  { key: 'action', label: 'Action' },
  { key: 'tcpFlags', label: 'TCP flags' },
  { key: 'pktDrops', label: 'Packet drops only' },
  { key: 'sampling', label: 'Sampling' }
];

const directionalFields = new Set<keyof FlowCaptureFilter>([
  'cidr',
  'sourcePort',
  'sourcePortRange',
  'sourcePorts',
  'destPort',
  'destPortRange',
  'destPorts',
  'port',
  'portRange',
  'ports',
  'peerIP',
  'peerCIDR'
]);

type FlowCaptureFiltersProps = Pick<WidgetProps, 'id' | 'value' | 'onChange' | 'disabled' | 'readonly'>;

const FlowCaptureFiltersEditor: React.FC<FlowCaptureFiltersProps> = ({
  id,
  value,
  onChange,
  disabled = false,
  readonly = false
}) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const filters = (Array.isArray(value) ? value : []) as FlowCaptureFilter[];
  const isReadOnly = disabled || readonly;
  const selectedFields = (filter: FlowCaptureFilter) => fields.filter(field => filter[field.key] !== undefined);
  const update = (index: number, patch: Partial<FlowCaptureFilter>) => {
    const next = { ...filters[index], ...patch };
    Object.keys(next).forEach(key => {
      if (next[key as keyof FlowCaptureFilter] === undefined) {
        delete next[key as keyof FlowCaptureFilter];
      }
    });
    onChange(
      filters.map((filter, i) => (i === index ? next : filter)),
      undefined,
      id
    );
  };
  const replaceField = (
    index: number,
    previousKey: keyof FlowCaptureFilter | undefined,
    nextKey: keyof FlowCaptureFilter
  ) => {
    const replacement = { ...filters[index] };
    if (previousKey) delete replacement[previousKey];
    Object.assign(replacement, { [nextKey]: nextKey === 'pktDrops' ? false : '' });
    onChange(
      filters.map((filter, i) => (i === index ? replacement : filter)),
      undefined,
      id
    );
  };

  return (
    <div id={id} data-test={id} className="flowcapture-filters">
      {filters.map((filter, index) => {
        const selected = selectedFields(filter);
        const conditions = selected.length > 0 ? selected : [undefined];
        return (
          <div className="co-dynamic-form__array-field-group-item" key={`${id}-${index}`}>
            {index > 0 && <Divider className="co-divider" />}
            <div className="row co-dynamic-form__array-field-group-remove">
              <Button
                icon={<MinusCircleIcon className="co-icon-space-r" />}
                type="button"
                variant="link"
                isDisabled={isReadOnly}
                data-test={`flowcapture-filter-remove-${index}`}
                onClick={() =>
                  onChange(
                    filters.filter((_, i) => i !== index),
                    undefined,
                    id
                  )
                }
              >
                {t('Remove filter')}
              </Button>
            </div>
            {conditions.map((field, conditionIndex) => {
              const selectedValue = field ? filter[field.key] : '';
              return (
                <div className="flowcapture-filter-row" key={`${id}-${index}-${conditionIndex}`}>
                  <FormSelect
                    aria-label={t('Filter field')}
                    isDisabled={isReadOnly}
                    value={field?.key || ''}
                    data-test={`flowcapture-filter-field-${index}-${conditionIndex}`}
                    onChange={(_event, next) => {
                      if (next) replaceField(index, field?.key, next as keyof FlowCaptureFilter);
                    }}
                  >
                    <FormSelectOption value="" label={t('Select a field')} />
                    {fields.map(option => (
                      <FormSelectOption key={option.key} value={option.key} label={t(option.label)} />
                    ))}
                  </FormSelect>
                  {field?.key === 'pktDrops' ? (
                    <Checkbox
                      id={`${id}-filter-value-${index}-${conditionIndex}`}
                      aria-label={t('Filter value')}
                      isDisabled={isReadOnly}
                      isChecked={selectedValue === true}
                      data-test={`flowcapture-filter-value-${index}-${conditionIndex}`}
                      onChange={(_event, checked) => update(index, { pktDrops: checked })}
                    />
                  ) : (
                    <TextInput
                      aria-label={t('Filter value')}
                      isDisabled={isReadOnly}
                      value={String(selectedValue ?? '')}
                      data-test={`flowcapture-filter-value-${index}-${conditionIndex}`}
                      onChange={(_event, next) => {
                        if (field) {
                          const numericField = new Set<keyof FlowCaptureFilter>([
                            'sourcePort',
                            'destPort',
                            'port',
                            'icmpType',
                            'icmpCode',
                            'sampling'
                          ]);
                          const value = numericField.has(field.key) ? Number(next) : next;
                          update(index, { [field.key]: value });
                        }
                      }}
                    />
                  )}
                  {field && directionalFields.has(field.key) ? (
                    <FormSelect
                      aria-label={t('Filter direction')}
                      isDisabled={isReadOnly}
                      value={
                        filter.direction === 'ingress'
                          ? 'Ingress'
                          : filter.direction === 'egress'
                            ? 'Egress'
                            : filter.direction || ''
                      }
                      data-test={`flowcapture-filter-direction-${index}-${conditionIndex}`}
                      onChange={(_event, next) => update(index, { direction: next || undefined })}
                    >
                      <FormSelectOption value="" label={t('Any direction')} />
                      <FormSelectOption value="Ingress" label={t('Ingress')} />
                      <FormSelectOption value="Egress" label={t('Egress')} />
                    </FormSelect>
                  ) : (
                    <span className="flowcapture-filter-direction-placeholder" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
      <div className="row">
        <Button
          icon={<PlusCircleIcon className="co-icon-space-r" />}
          type="button"
          variant="link"
          isDisabled={isReadOnly}
          data-test="flowcapture-filter-add"
          onClick={() => onChange([...filters, {}], undefined, id)}
        >
          {t('Add filter')}
        </Button>
      </div>
    </div>
  );
};

export const FlowCaptureFiltersWidget: React.FC<WidgetProps> = props => <FlowCaptureFiltersEditor {...props} />;

export const FlowCaptureFiltersField: React.FC<FieldProps> = props => (
  <FieldSet
    defaultLabel={props.schema.title}
    formData={props.formData}
    idSchema={props.idSchema}
    required={Boolean(props.required)}
    schema={props.schema}
    uiSchema={props.uiSchema || {}}
  >
    <FlowCaptureFiltersEditor
      id={props.idSchema.$id}
      value={props.formData}
      onChange={props.onChange}
      disabled={props.disabled}
      readonly={props.readonly}
    />
  </FieldSet>
);

export default FlowCaptureFiltersWidget;
