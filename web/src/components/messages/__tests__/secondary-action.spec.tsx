import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { ContextSingleton } from '../../../utils/context';
import { SecondaryAction } from '../secondary-action';

jest.mock('../../../utils/url', () => ({
  Link: ({
    to,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: { pathname: string };
  }) => <a {...props} href={to.pathname} />
}));

describe('<SecondaryAction />', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows OpenShift console links in plugin mode', () => {
    ContextSingleton.init('openshift-console-plugin');

    const { rerender } = render(<SecondaryAction />);

    const flowCollectorLink = screen.getByRole('link', { name: 'Show FlowCollector CR' });
    expect(flowCollectorLink).toHaveAttribute('href', '/k8s/cluster/flows.netobserv.io~v1beta2~FlowCollector/cluster');
    expect(flowCollectorLink).toHaveAttribute('target', '_blank');
    expect(flowCollectorLink).toHaveAttribute('data-test', 'flowcollector-link');

    const healthDashboardLink = screen.getByRole('link', { name: 'Show health dashboard' });
    expect(healthDashboardLink).toHaveAttribute('href', '/monitoring/dashboards/grafana-dashboard-netobserv-health');
    expect(healthDashboardLink).toHaveAttribute('target', '_blank');
    expect(healthDashboardLink).toHaveAttribute('data-test', 'health-dashboard-link');

    healthDashboardLink.focus();
    rerender(<SecondaryAction />);

    expect(screen.getByRole('link', { name: 'Show FlowCollector CR' })).toBe(flowCollectorLink);
    expect(screen.getByRole('link', { name: 'Show health dashboard' })).toBe(healthDashboardLink);
    expect(healthDashboardLink).toHaveFocus();
  });

  it('hides OpenShift console links in standalone mode and preserves other actions', () => {
    ContextSingleton.init('standalone');
    const clearFilters = jest.fn();

    render(<SecondaryAction clearFilters={clearFilters} />);

    expect(screen.queryByRole('link', { name: 'Show FlowCollector CR' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Show health dashboard' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear all filters' }));
    expect(clearFilters).toHaveBeenCalledTimes(1);
  });
});
