import { act, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { ContextSingleton } from '../../../utils/context';
import { ConfigurationActionsContext } from '../../drawer-extensions';
import { emptyStat, HealthItem } from '../health-helper';
import { RuleDetails } from '../rule-details';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key })
}));

const item: HealthItem = {
  ruleName: 'Packet delivery failed',
  ruleID: 'test-rule',
  metadata: { alertThresholdF: 0, upperBoundF: 100, upperBound: '100', unit: '%', links: [] },
  value: 10,
  severity: 'critical',
  state: 'firing',
  threshold: '',
  thresholdF: 0,
  upperBound: '100',
  labels: { namespace: 'payments' },
  summary: 'Packet delivery failed',
  description: ''
};

const ConfigurationProvider: NonNullable<React.ContextType<typeof ConfigurationActionsContext>> = ({
  children,
  scope
}) =>
  children(
    scope?.namespace === 'payments'
      ? [
          {
            id: 'configuration',
            name: 'View in Network Configuration',
            url: '/k8s/ns/payments/networking-topology'
          }
        ]
      : []
  );

describe('Health rule action menu', () => {
  beforeEach(() => ContextSingleton.init('openshift-console-plugin'));
  afterEach(() => ContextSingleton.init('standalone'));

  it('adds the scoped configuration link alongside the inspect actions', async () => {
    const stat = emptyStat('payments', undefined, 'Namespace');
    stat.critical.firing = [item];

    render(
      <ConfigurationActionsContext.Provider value={ConfigurationProvider}>
        <RuleDetails kind="Namespace" resourceHealth={stat} />
      </ConfigurationActionsContext.Provider>
    );

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Kebab toggle' }));
    });
    expect(screen.getByText('Inspect alert')).toBeInTheDocument();
    expect(screen.getByText('Inspect network traffic')).toBeInTheDocument();
    expect(screen.getByText('View in Network Configuration')).toHaveAttribute(
      'href',
      '/k8s/ns/payments/networking-topology'
    );
  });

  it('does not add the link to a global rule or when the configuration provider is absent', async () => {
    const global = emptyStat('');
    global.critical.firing = [item];
    const view = render(
      <ConfigurationActionsContext.Provider value={ConfigurationProvider}>
        <RuleDetails kind="Global" resourceHealth={global} />
      </ConfigurationActionsContext.Provider>
    );

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Kebab toggle' }));
    });
    expect(screen.queryByText('View in Network Configuration')).not.toBeInTheDocument();

    const stat = emptyStat('payments', undefined, 'Namespace');
    stat.critical.firing = [item];
    view.rerender(<RuleDetails kind="Namespace" resourceHealth={stat} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Kebab toggle' }));
    });
    expect(screen.getByText('Inspect network traffic')).toBeInTheDocument();
    expect(screen.queryByText('View in Network Configuration')).not.toBeInTheDocument();
  });
});
