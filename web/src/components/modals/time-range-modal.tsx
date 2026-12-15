import {
  Button,
  Content,
  ContentVariants,
  DatePicker,
  Flex,
  FlexItem,
  isValidDate,
  TimePicker,
  Tooltip
} from '@patternfly/react-core';
import * as _ from 'lodash';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { TimeRange, toISODateString, twentyFourHourTime } from '../../utils/datetime';
import { formatDuration, getDateMsInSeconds, getDateSInMiliseconds } from '../../utils/duration';
import Modal from './modal';
import './time-range-modal.css';

export interface TimeRangeModalProps {
  maxChunkAge?: number;
  isModalOpen: boolean;
  setModalOpen: (v: boolean) => void;
  range: TimeRange;
  setRange: (r: TimeRange) => void;
  id?: string;
}

export const TimeRangeModal: React.FC<TimeRangeModalProps> = ({
  id,
  isModalOpen,
  setModalOpen,
  range,
  setRange,
  maxChunkAge
}) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const [error, setError] = React.useState<string | undefined>();
  const [fromDate, setFromDate] = React.useState<string | undefined>();
  const [fromTime, setFromTime] = React.useState<string>('');
  const [toDate, setToDate] = React.useState<string | undefined>();
  const [toTime, setToTime] = React.useState<string>('');

  const validateFrom = React.useCallback(
    (date: Date): string => {
      if (date > new Date()) {
        return t('From date cannot be in the future');
      }
      return '';
    },
    [t]
  );

  //this is a hack to allow user to type into date / time inputs without having to delete previous content
  const onInput = (e: React.FormEvent<HTMLDivElement>, type: 'date' | 'time') => {
    const input = e.target as HTMLInputElement;
    const inputEvent = e.nativeEvent as InputEvent;

    //save cursor position
    let start = input.selectionStart as number;
    let end = input.selectionEnd as number;

    //split date / time accordingly
    const delimiter = type === 'date' ? '-' : ':';
    const valueParts = input.value.split(delimiter);

    //hack delimiters only when caracters are added one by one
    if (start === end && inputEvent.inputType === 'insertText' && inputEvent.data !== delimiter) {
      //new caracter has been added before the delimiter, we need to move it to the next part
      switch (type) {
        case 'date':
          if (start === 5 && valueParts.length > 1) {
            valueParts[1] = inputEvent.data + valueParts[1];
            start++;
          } else if (start === 8 && valueParts.length > 2) {
            valueParts[2] = inputEvent.data + valueParts[2];
            start++;
          }
          break;
        case 'time':
          if (start === 3 && valueParts.length > 1) {
            valueParts[1] = inputEvent.data + valueParts[1];
            start++;
          } else if (start === 6 && valueParts.length > 2) {
            valueParts[2] = inputEvent.data + valueParts[2];
            start++;
          }
          break;
      }
      end = start;
    }

    let truncatedValue = '';
    for (let i = 0; i < 3; i++) {
      if (truncatedValue.length) {
        truncatedValue += delimiter;
      }

      const isYear = type === 'date' && i === 0;
      if (valueParts.length > i) {
        const len = isYear ? 4 : 2;
        truncatedValue += valueParts[i].slice(0, len).padEnd(len, '0');
      } else {
        truncatedValue += isYear ? '0000' : '00';
      }
    }

    //update input value
    input.value = truncatedValue;

    //restore position
    input.setSelectionRange(start, end);
  };

  const reloadInput = React.useCallback(() => {
    const from = new Date(getDateSInMiliseconds(range.from));
    const to = new Date(getDateSInMiliseconds(range.to));
    setFromDate(toISODateString(from));
    setFromTime(twentyFourHourTime(from, true));
    setToDate(toISODateString(to));
    setToTime(twentyFourHourTime(to, true));
  }, [range]);

  const onCancel = React.useCallback(() => {
    reloadInput();
    setModalOpen(false);
  }, [reloadInput, setModalOpen]);

  const onSave = React.useCallback(() => {
    //update time inputs
    const from = getDateMsInSeconds(Date.parse(`${fromDate} ${fromTime}`));
    const to = getDateMsInSeconds(Date.parse(`${toDate} ${toTime}`));
    setRange({ from, to });
  }, [fromDate, fromTime, setRange, toDate, toTime]);

  const getDateTimePickers = React.useCallback(() => {
    if (fromDate && fromTime && toDate && toTime) {
      return (
        <Flex className="date-time-pickers-container" direction={{ default: 'column' }}>
          <FlexItem>
            <Content component={ContentVariants.h4}>{t('From')}</Content>
            <Flex direction={{ default: 'row' }} className="time-range-row">
              <FlexItem>
                <DatePicker
                  data-test="from-date-picker"
                  validators={[validateFrom]}
                  //arguments positions are changing according to PF version
                  onChange={(e: unknown, v: unknown) => setFromDate(typeof e === 'string' ? String(e) : String(v))}
                  onInput={e => onInput(e, 'date')}
                  value={fromDate}
                  appendTo={() => document.body}
                />
              </FlexItem>
              <FlexItem>
                <TimePicker
                  data-test="from-time-picker"
                  is24Hour
                  includeSeconds
                  placeholder="hh:mm:ss"
                  delimiter=":"
                  //arguments positions are changing according to PF version
                  onChange={(e: unknown, t: unknown) => setFromTime(typeof e === 'string' ? String(e) : String(t))}
                  onInput={e => onInput(e, 'time')}
                  time={fromTime}
                  menuAppendTo={() => document.body}
                />
              </FlexItem>
            </Flex>
          </FlexItem>
          <FlexItem>
            <Content component={ContentVariants.h4}>{t('To')}</Content>
            <Flex direction={{ default: 'row' }} className="time-range-row">
              <FlexItem>
                <DatePicker
                  data-test="to-date-picker"
                  rangeStart={fromDate ? new Date(Date.parse(fromDate)) : undefined}
                  //arguments positions are changing according to PF version
                  onChange={(e: unknown, v: unknown) => setToDate(typeof e === 'string' ? String(e) : String(v))}
                  onInput={e => onInput(e, 'date')}
                  value={toDate}
                  appendTo={() => document.body}
                />
              </FlexItem>
              <FlexItem>
                <TimePicker
                  data-test="to-time-picker"
                  is24Hour
                  includeSeconds
                  placeholder="hh:mm:ss"
                  delimiter=":"
                  //arguments positions are changing according to PF version
                  onChange={(e: unknown, t: unknown) => setToTime(typeof e === 'string' ? String(e) : String(t))}
                  onInput={e => onInput(e, 'time')}
                  time={toTime}
                  menuAppendTo={() => document.body}
                />
              </FlexItem>
            </Flex>
          </FlexItem>
        </Flex>
      );
    }
    return <></>;
  }, [validateFrom, fromDate, fromTime, t, toDate, toTime]);

  React.useEffect(() => {
    const from = new Date(Date.parse(`${fromDate} ${fromTime}`));
    const to = new Date(Date.parse(`${toDate} ${toTime}`));
    if (!isValidDate(from) || !isValidDate(to)) {
      setError(t('Invalid date / time'));
    } else if (from > new Date()) {
      setError(t('From date cannot be in the future'));
    } else if (to.getTime() < from.getTime()) {
      setError(t('To date must be after From date'));
    } else {
      setError(undefined);
    }
  }, [fromDate, fromTime, t, toDate, toTime]);

  //set date / time at first start
  React.useEffect(() => {
    if (!fromDate || !fromTime || !toDate || !toTime) {
      reloadInput();
    }
  }, [fromDate, fromTime, reloadInput, toDate, toTime]);

  return (
    <Modal
      id={id}
      title={t('Custom time range')}
      isOpen={isModalOpen}
      scrollable={false}
      onClose={() => onCancel()}
      footer={
        <>
          <Button data-test="time-range-reset" key="reset" variant="link" onClick={reloadInput}>
            {t('Reset')}
          </Button>
          <Button data-test="time-range-cancel" key="cancel" variant="link" onClick={onCancel}>
            {t('Cancel')}
          </Button>
          <Tooltip
            //css hide tooltip here to avoid render issue
            className={'time-range-tooltip' + (_.isEmpty(error) ? '-empty' : '')}
            content={error}
            isVisible={error !== undefined}
          >
            <Button
              data-test="time-range-save"
              isDisabled={error !== undefined}
              key="confirm"
              variant="primary"
              onClick={() => onSave()}
            >
              {t('Save')}
            </Button>
          </Tooltip>
        </>
      }
    >
      <Content>
        <Content component={ContentVariants.p}>
          {t('Select a custom time range. Flows are selected based on their End Time value.')}
        </Content>
      </Content>
      {getDateTimePickers()}
      {maxChunkAge && (
        <Content>
          <Content component={ContentVariants.blockquote}>
            {t(
              'Collection latency could be up to {{maxChunkAge}} corresponding to the current Loki "max_chunk_age" ingester configuration.',
              { maxChunkAge: formatDuration(maxChunkAge) }
            )}
          </Content>
        </Content>
      )}
    </Modal>
  );
};

export default TimeRangeModal;
