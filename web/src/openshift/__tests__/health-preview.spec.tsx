import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { MemoryRouter } from 'react-router';
import { fetchNetworkHealth } from '../../components/health/health-fetcher';
import { HealthItem } from '../../components/health/health-helper';
import { defaultConfig } from '../../model/config';
import { loadConfig } from '../../utils/config';
import { ContextSingleton } from '../../utils/context';
import HealthPreview from '../health-preview';

jest.unmock('react-router');
jest.mock('../../components/health/health-fetcher', () => ({ fetchNetworkHealth: jest.fn() }));
jest.mock('../../utils/config', () => ({ loadConfig: jest.fn() }));

const alert: HealthItem = {
  description: '',
  labels: { namespace: 'payments' },
  metadata: {
    alertThresholdF: 0,
    upperBound: '100',
    upperBoundF: 100,
    unit: '%',
    links: [],
    namespaceLabels: ['namespace']
  },
  ruleName: 'packet_drop',
  severity: 'critical',
  state: 'firing',
  summary: 'Packet drops',
  threshold: '0',
  thresholdF: 0,
  upperBound: '100',
  value: 50
};

describe('Network Health preview', () => {
  beforeEach(() => {
    ContextSingleton.init('openshift-console-plugin');
    jest.mocked(loadConfig).mockResolvedValue({ config: defaultConfig, error: null });
  });

  afterEach(() => ContextSingleton.init('standalone'));

  it('shows the weighted score and explains it on focus, alongside rule score squares', async () => {
    jest.mocked(fetchNetworkHealth).mockResolvedValue({ healthItems: [alert], alertRules: [] });
    render(
      <MemoryRouter>
        <HealthPreview namespace="payments" />
      </MemoryRouter>
    );

    const score = await screen.findByText('3');
    const indicator = score.closest('[tabindex]')!;
    expect(screen.getByRole('img', { name: 'Score: 3' })).toHaveClass('cell');
    fireEvent.focus(indicator);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Includes namespace and workload rules.');
  });

  it('keeps the score unavailable when health data cannot be fetched', async () => {
    jest.mocked(fetchNetworkHealth).mockRejectedValue(new Error('fetch failed'));
    render(
      <MemoryRouter>
        <HealthPreview namespace="payments" />
      </MemoryRouter>
    );
    expect(await screen.findByText('Health preview is unavailable')).toBeInTheDocument();
    expect(screen.queryByText('Score')).not.toBeInTheDocument();
  });

  it('uses the plain Network Health score when the namespace has no issues', async () => {
    jest.mocked(fetchNetworkHealth).mockResolvedValue({ healthItems: [], alertRules: [] });
    render(
      <MemoryRouter>
        <HealthPreview namespace="payments" />
      </MemoryRouter>
    );
    expect(await screen.findByText('10')).toBeInTheDocument();
    expect(screen.queryByText(/\/ 10/)).not.toBeInTheDocument();
  });

  it('does not show a perfect score for a kernel-drop recording just above the info threshold', async () => {
    const kernelDrops: HealthItem = {
      ...alert,
      severity: 'info',
      state: 'recording',
      summary: 'Too many packets dropped by the kernel',
      threshold: '10',
      thresholdF: 10,
      value: 10.6227
    };
    jest.mocked(fetchNetworkHealth).mockResolvedValue({ healthItems: [kernelDrops], alertRules: [] });
    render(
      <MemoryRouter>
        <HealthPreview namespace="payments" />
      </MemoryRouter>
    );

    expect(await screen.findByText('9.97')).toBeInTheDocument();
    expect(screen.getByText(kernelDrops.summary)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Score: 9.97' })).toBeInTheDocument();
    expect(screen.queryByText('10')).not.toBeInTheDocument();
  });
});
