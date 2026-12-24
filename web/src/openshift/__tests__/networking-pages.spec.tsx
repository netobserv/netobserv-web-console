import type { ActionServiceProvider } from '@openshift-console/dynamic-plugin-sdk';
import type { Extension } from '@openshift-console/dynamic-plugin-sdk/lib/types';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { MemoryRouter } from 'react-router';
import { TrafficPage } from '../networking-pages';
import type { NetworkingScope } from '../networking-scope';

jest.unmock('react-router');

jest.mock('../../components/netflow-traffic-parent', () => {
  const { DrawerTabs } = jest.requireActual<typeof import('../../components/drawer-extensions')>(
    '../../components/drawer-extensions'
  );
  return {
    __esModule: true,
    default: () => (
      <DrawerTabs scope={{ resource: { kind: 'Pod', name: 'demo', namespace: 'app' } }}>
        {tabs =>
          tabs.map(({ id, title, content }) => (
            <section key={id} aria-label={String(title)}>
              {content}
            </section>
          ))
        }
      </DrawerTabs>
    )
  };
});

jest.mock('../../components/health/network-health', () => ({ __esModule: true, default: () => null }));

jest.mock('@openshift-console/dynamic-plugin-sdk', () => ({
  ActionServiceProvider: ({ context, children }: React.ComponentProps<typeof ActionServiceProvider>) =>
    children({
      actions: context['netobserv-plugin.networking-links']
        ? [{ cta: { href: '/audit' }, id: 'example.audit-link', label: 'Audit log' }]
        : [],
      options: [],
      loaded: true,
      error: undefined
    }),
  useResolvedExtensions: (matches: (extension: Extension) => boolean) => [
    [
      {
        type: 'networking.topology/configuration-panel',
        properties: { kinds: ['Pod'], component: () => <span>Network configuration</span> }
      },
      {
        type: 'networking.topology/configuration-panel',
        properties: { kinds: ['Pod'], component: () => <span>Additional configuration</span> }
      },
      {
        type: 'netobserv.drawer/tab',
        properties: {
          id: 'example.audit',
          title: 'Audit',
          requiresNamespace: true,
          component: ({ resource }: NetworkingScope) => <span>Audit for {resource?.name}</span>
        }
      },
      {
        type: 'netobserv.drawer/tab',
        properties: { id: 'example.route', title: 'Route audit', kinds: ['Route'], component: () => null }
      }
    ].filter(matches)
  ]
}));

it('resolves additional panels, tabs and links from the console registry', () => {
  render(
    <MemoryRouter>
      <TrafficPage />
    </MemoryRouter>
  );

  expect(screen.getByText('Network configuration')).toBeInTheDocument();
  expect(screen.getByText('Additional configuration')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Audit log' })).toHaveAttribute('href', '/audit');
  expect(screen.getByRole('region', { name: 'Audit' })).toHaveTextContent('Audit for demo');
  expect(screen.queryByRole('region', { name: 'Route audit' })).not.toBeInTheDocument();
});
