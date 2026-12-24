import { Drawer, DrawerContent } from '@patternfly/react-core';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';

import { DefaultColumnSample } from '../../../__tests-data__/columns';
import { FilterDefinitionSample, FiltersSample } from '../../../__tests-data__/filters';
import { FlowsSample, UnknownFlow } from '../../../__tests-data__/flows';
import { DrawerTabsContext, DrawerTabsProps } from '../../../drawer-extensions';
import RecordPanel, { RecordDrawerProps } from '../record-panel';

describe('<RecordPanel />', () => {
  const mocks: RecordDrawerProps = {
    record: FlowsSample[0],
    columns: DefaultColumnSample,
    filters: FiltersSample,
    filterDefinitions: FilterDefinitionSample,
    range: 300,
    type: 'flowLog',
    canSwitchTypes: false,
    allowPktDrops: false,
    setFilters: jest.fn(),
    setRange: jest.fn(),
    setType: jest.fn(),
    onClose: jest.fn(),
    id: 'record-panel-test'
  };

  const renderInDrawer = (props: RecordDrawerProps) =>
    render(
      <Drawer isExpanded>
        <DrawerContent panelContent={<RecordPanel {...props} />}>
          <div />
        </DrawerContent>
      </Drawer>
    );

  it('should render component', async () => {
    const { rerender } = renderInDrawer(mocks);
    await waitFor(() => {
      expect(document.querySelector('#record-panel-test')).toBeTruthy();
    });
    const fieldContainers = document.querySelectorAll('.record-field-container');
    expect(fieldContainers.length).toBe(20);
    expect(document.querySelector('[data-test-id="drawer-field-IcmpType"]')).toBeNull();
    expect(document.querySelector('[data-test-id="drawer-field-IcmpCode"]')).toBeNull();
    expect(screen.queryByRole('tab', { name: 'Configuration' })).toBeNull();

    rerender(
      <Drawer isExpanded>
        <DrawerContent panelContent={<RecordPanel {...mocks} record={UnknownFlow} />}>
          <div />
        </DrawerContent>
      </Drawer>
    );
    await waitFor(() => {
      expect(document.querySelectorAll('.record-field-container').length).toBe(4);
    });
  });

  it('opens the first available endpoint by default and resets the choice on a new flow', () => {
    const DrawerTabsProvider: React.FC<DrawerTabsProps> = ({ scope, children }) =>
      children(
        scope?.resource
          ? [
              {
                id: 'configuration',
                title: 'Configuration',
                content: <div data-testid="endpoint-configuration">{scope.resource.name}</div>
              },
              {
                id: 'extension:other-plugin.audit',
                title: 'Audit',
                content: <div data-testid="endpoint-audit">{scope.resource.name}</div>
              }
            ]
          : []
      );
    const drawerWithConfiguration = (record: RecordDrawerProps['record']) => (
      <DrawerTabsContext.Provider value={DrawerTabsProvider}>
        <Drawer isExpanded>
          <DrawerContent panelContent={<RecordPanel {...mocks} record={record} />}>
            <div />
          </DrawerContent>
        </Drawer>
      </DrawerTabsContext.Provider>
    );
    const { rerender } = render(drawerWithConfiguration(mocks.record));
    const sourceName = `${mocks.record.fields.SrcK8S_Name} (Source)`;
    const destinationName = `${mocks.record.fields.DstK8S_Name} (Destination)`;
    expect(screen.getByRole('button', { name: sourceName })).toHaveClass('borderless-accordion');
    expect(screen.getByRole('button', { name: destinationName })).toHaveClass('borderless-accordion');

    fireEvent.click(screen.getByRole('tab', { name: 'Configuration' }));
    expect(screen.getByRole('tab', { name: 'Audit' })).toBeInTheDocument();

    const source = screen.getByRole('button', { name: sourceName });
    const destination = screen.getByRole('button', { name: destinationName });
    expect(source).toHaveClass('borderless-accordion');
    expect(destination).toHaveClass('borderless-accordion');
    expect(source).toHaveAttribute('aria-expanded', 'true');
    expect(destination).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByTestId('endpoint-configuration').textContent).toBe(mocks.record.fields.SrcK8S_Name);

    fireEvent.click(destination);
    expect(source).toHaveAttribute('aria-expanded', 'false');
    expect(destination).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('endpoint-configuration').textContent).toBe(mocks.record.fields.DstK8S_Name);
    fireEvent.click(destination);
    expect(screen.queryByTestId('endpoint-configuration')).toBeNull();

    rerender(
      drawerWithConfiguration({
        ...mocks.record,
        key: 42,
        fields: { ...mocks.record.fields, SrcK8S_Name: undefined }
      })
    );
    expect(screen.queryByRole('button', { name: sourceName })).toBeNull();
    expect(screen.getByRole('button', { name: destinationName })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('endpoint-configuration').textContent).toBe(mocks.record.fields.DstK8S_Name);
    fireEvent.click(screen.getByRole('tab', { name: 'Audit' }));
    expect(screen.getByTestId('endpoint-audit').textContent).toBe(mocks.record.fields.DstK8S_Name);
  });

  it('should close on click', async () => {
    renderInDrawer(mocks);
    await waitFor(() => {
      expect(document.querySelector('[data-test-id="drawer-close-button"]')).toBeTruthy();
    });
    fireEvent.click(document.querySelector('[data-test-id="drawer-close-button"]')!);
    expect(mocks.onClose).toHaveBeenCalled();
  });

  it('should render ICMP', async () => {
    const flowWithICMP = {
      ...mocks.record,
      fields: {
        ...mocks.record.fields,
        IcmpType: 8,
        IcmpCode: 0
      }
    };
    renderInDrawer({ ...mocks, record: flowWithICMP });
    await waitFor(() => {
      expect(document.querySelector('[data-test-id="drawer-field-IcmpType"]')).toBeTruthy();
    });
    expect(document.querySelector('[data-test-id="drawer-field-IcmpCode"]')).toBeTruthy();
  });
});
