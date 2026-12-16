import { render, screen } from '@testing-library/react';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import * as React from 'react';
import { MemoryRouter } from 'react-router';
import { parse } from 'yaml';
import { getConfig, getFlowMetrics, getRole } from '../../api/routes';
import { defaultConfig } from '../../model/config';
import { ContextSingleton } from '../../utils/context';
import type { NetworkingScope } from '../networking-scope';
import TrafficPreview from '../traffic-preview';

jest.unmock('react-router');

jest.mock('../../api/routes', () => ({
  getConfig: jest.fn(),
  getFlowMetrics: jest.fn(),
  getRole: jest.fn()
}));

jest.mock('react-i18next', () => {
  const t = (key: string) => key;
  return { useTranslation: () => ({ t }) };
});

const { frontend } = parse(readFileSync(resolve(__dirname, '../../../../config/sample-config.yaml'), 'utf8'));
const resource = { kind: 'NetworkAttachmentDefinition', namespace: 'networks', name: 'backend' };

const renderPreview = (scope: NetworkingScope) =>
  render(
    <MemoryRouter>
      <TrafficPreview {...scope} />
    </MemoryRouter>
  );

const rawQueries = () => jest.mocked(getFlowMetrics).mock.calls.map(([query]) => decodeURIComponent(query.filters!));

describe('Scoped traffic preview', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    ContextSingleton.init('openshift-console-plugin');
    jest.mocked(getRole).mockResolvedValue('admin');
    jest.mocked(getFlowMetrics).mockResolvedValue({
      metrics: [],
      stats: { numQueries: 1, limitReached: false, dataSources: ['loki'] }
    });
    jest.mocked(getConfig).mockResolvedValue({
      ...defaultConfig,
      ...frontend,
      features: ['multiNetworks'],
      dataSources: ['loki']
    });
  });
  afterEach(() => ContextSingleton.init('standalone'));

  it('uses the exact NAD identity for both directions and the Network Traffic link', async () => {
    jest.mocked(getConfig).mockResolvedValue({
      ...defaultConfig,
      ...frontend,
      features: ['multiNetworks'],
      dataSources: ['loki']
    });
    render(
      <MemoryRouter>
        <TrafficPreview namespace="workloads" resource={resource} />
      </MemoryRouter>
    );

    const link = await screen.findByRole('link', { name: 'View network traffic' });
    const target = new URL(link.getAttribute('href')!, 'http://console.test');
    expect(target.searchParams.get('filters')).toBe('src_network="networks/backend"');
    expect(target.searchParams.get('match')).toBe('bidirectional');
    expect(target.searchParams.get('namespace')).toBe('networks');
    expect(rawQueries()).toEqual([
      'SrcK8S_NetworkName="networks/backend"',
      'DstK8S_NetworkName="networks/backend"',
      'SrcK8S_NetworkName="networks/backend"&DstK8S_NetworkName="networks/backend"'
    ]);
    expect(screen.getByText('No flows in the last 5 minutes')).toBeInTheDocument();
  });

  it('shows unavailable when Prometheus lacks a directional network label', async () => {
    jest.mocked(getConfig).mockResolvedValue({
      ...defaultConfig,
      ...frontend,
      features: ['multiNetworks'],
      dataSources: ['prom'],
      promLabels: ['SrcK8S_NetworkName']
    });
    render(
      <MemoryRouter>
        <TrafficPreview resource={resource} />
      </MemoryRouter>
    );

    expect(await screen.findByText('Traffic preview is unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View network traffic' })).not.toBeInTheDocument();
    expect(getFlowMetrics).not.toHaveBeenCalled();
  });

  it('uses the attachment name and logical network name as alternatives for a CUDN attachment', async () => {
    renderPreview({ resource, networkNames: ['networks/backend', 'shared'] });
    await screen.findByRole('link', { name: 'View network traffic' });
    expect(rawQueries().slice(0, 2)).toEqual([
      'SrcK8S_NetworkName="networks/backend","shared"',
      'DstK8S_NetworkName="networks/backend","shared"'
    ]);
  });

  it('matches either backend Service without matching Services from another namespace', async () => {
    renderPreview({ resource: { kind: 'Route', name: 'app', namespace: 'demo' }, backendServices: ['blue', 'green'] });
    expect(await screen.findByText('Backend Service traffic')).toBeInTheDocument();
    const link = await screen.findByRole('link', { name: 'View network traffic' });
    const params = new URL(link.getAttribute('href')!, 'http://console.test').searchParams;
    expect(params.get('filters')).toBe('dst_kind="Service";dst_namespace="demo";dst_name="blue","green"');
    expect(rawQueries()).toEqual(['DstK8S_Type="Service"&DstK8S_Namespace="demo"&DstK8S_Name="blue","green"']);
  });

  it('matches the exact interface on one observing node without including other nodes', async () => {
    renderPreview({ resource: { kind: 'NodeInterface', name: 'bond0.10' }, agentIPs: ['192.0.2.21'] });
    const link = await screen.findByRole('link', { name: 'View network traffic' });
    const params = new URL(link.getAttribute('href')!, 'http://console.test').searchParams;
    expect(params.get('dataSource')).toBe('loki');
    expect(params.get('filters')).toBe('agent_ip="192.0.2.21";interfaces="bond0.10"');
    expect(rawQueries()).toEqual([String.raw`AgentIP="192.0.2.21"&Interfaces=(?-i:\x22bond0\.10\x22)`]);
  });

  it('matches both directions of an owner rather than the representative Pod', async () => {
    renderPreview({ resource: { kind: 'Deployment', name: 'app', namespace: 'demo' } });
    await screen.findByRole('link', { name: 'View network traffic' });
    expect(rawQueries().slice(0, 2)).toEqual([
      'SrcK8S_OwnerType="Deployment"&SrcK8S_Namespace="demo"&SrcK8S_OwnerName="app"',
      'DstK8S_OwnerType="Deployment"&DstK8S_Namespace="demo"&DstK8S_OwnerName="app"'
    ]);
  });

  it('only matches explicitly labeled primary pod traffic on the default NAD', async () => {
    renderPreview({
      resource: { kind: 'NetworkAttachmentDefinition', name: 'default', namespace: 'openshift-ovn-kubernetes' }
    });
    await screen.findByRole('link', { name: 'View network traffic' });
    expect(rawQueries().slice(0, 2)).toEqual([
      'SrcK8S_NetworkName="primary"&SrcK8S_Type="Pod"',
      'DstK8S_NetworkName="primary"&DstK8S_Type="Pod"'
    ]);
  });
});
