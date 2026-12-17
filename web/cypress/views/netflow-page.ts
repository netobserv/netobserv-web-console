/* eslint-disable @typescript-eslint/no-namespace */
declare global {
    namespace Cypress {
        interface Chainable {
            checkPanelsNum(panels?: number): Chainable<Element>
            checkPanel(panelName: string[]): Chainable<Element>
            openPanelsModal(): Chainable<Element>
            openColumnsModal(): Chainable<Element>
            selectAndVerifyColumns(columnSelectors: string[]): Chainable<Element>
            checkPopItems(id: string, names: string[]): Chainable<Element>
            checkQuerySummary(selector: string, options?: Partial<Cypress.Timeoutable>): Chainable<Element>
            checkPerformance(page: string, loadTime: number, memoryUsage: number): Chainable<Element>
            changeQueryOption(name: string): Chainable<Element>
            visitNetflowTrafficTab(page: string): Chainable<Element>
            checkNetflowTraffic(loki?: string): Chainable<Element>
        }
    }
}

type Group = 'Node' | 'Namespace' | 'Owner' | 'Resource'

export function getMemoryUsageMB(): number {
    return Math.round((window.performance as any).memory?.usedJSHeapSize / 1048576)
}

export type ViewId =
    | 'all'
    | 'pktdrop'
    | 'dns'
    | 'rtt'
    | 'tls'
    | 'udn'
    | 'networkEvents'
    | 'packetTranslation'

export const netflowPage = {
    visit: (clearfilters = true) => {
        // Only clear NetObserv settings — full clearLocalStorage drops Console session
        cy.clearNetobservLocalStorage()
        cy.visit('/netflow-traffic')

        // Wait for the plugin page to render. On slow CI clusters the Console
        // may redirect to a login/overview page or the plugin may not register
        // in time. Retry with a fresh visit if needed.
        cy.get('body').then($body => {
            if ($body.find('#overview-container').length === 0) {
                cy.wait(15000)
                cy.get('body').then($body2 => {
                    if ($body2.find('#overview-container').length === 0) {
                        cy.log('overview-container not found after visit, retrying with fresh visit')
                        cy.clearNetobservLocalStorage()
                        cy.visit('/netflow-traffic')
                    }
                })
            }
        })
        cy.get('#overview-container', { timeout: 60000 }).should('exist')
        // Default filters apply async after frontend-config load; wait until filter
        // UI has settled (either active chips → clear-all, or none → set-default).
        netflowPage.waitForFilterToolbar()

        cy.wrap(clearfilters).then(shouldClearFilters => {
            if (shouldClearFilters) {
                netflowPage.clearAllFilters()
            }
        })
        // set the page to auto refresh
        netflowPage.setAutoRefresh()

        netflowPage.waitForLokiQuery()

        cy.byTestID('no-results-found', { timeout: 60000 }).should('not.exist')
    },
    /**
     * Select a feature view from the view selector dropdown.
     * Feature-specific panels/columns only appear after selecting their view.
     */
    selectView: (view: ViewId) => {
        const viewOptionMap: Record<ViewId, string> = {
            all: '#view-option-all',
            pktdrop: '#view-option-pktdrop',
            dns: '#view-option-dns',
            rtt: '#view-option-rtt',
            tls: '#view-option-tls',
            udn: '#view-option-udn',
            networkEvents: '#view-option-networkEvents',
            packetTranslation: '#view-option-packetTranslation'
        }
        cy.get('[data-test="view-selector-dropdown"]').click()
        cy.get(viewOptionMap[view]).click()
        netflowPage.waitForLokiQuery()
    },
    waitForFilterToolbar: () => {
        cy.get(
            '[data-test="clear-all-filters-button"], [data-test="set-default-filters-button"]',
            { timeout: 30000 }
        ).should('exist')
    },
    setAutoRefresh: () => {
        cy.byTestID(genSelectors.refreshDrop).should('exist').invoke('text').then((text) => {
            if (text === "Refresh off") {
                cy.byTestID(genSelectors.refreshDrop).click({ force: true })
                cy.get('[data-test="15s"]').should('exist').click()
            }
        })
    },
    stopAutoRefresh: () => {
        cy.byTestID(genSelectors.refreshDrop).should('exist').invoke('text').then((text) => {
            if (!text.includes("Refresh off")) {
                cy.byTestID(genSelectors.refreshDrop).click()
                cy.byTestID('OFF_KEY').click()
            }
        })
    },
    /**
     * Trigger a manual refresh and wait for the query to settle. Use after
     * changing query options (scope, group, filters) that only re-query on
     * the next refresh cycle now that the 15s auto-refresh is stopped.
     */
    refreshNow: () => {
        cy.byTestID(genSelectors.refreshBtn).click({ force: true })
        netflowPage.waitForLokiQuery()
    },
    resetClearFilters: () => {
        const tryReset = (retries = 3): void => {
            cy.get('body').then($body => {
                if ($body.find('[data-test="set-default-filters-button"]').length > 0) {
                    cy.byTestID("set-default-filters-button").click({ force: true })
                } else if (retries > 0) {
                    cy.wait(500)
                    tryReset(retries - 1)
                }
            })
        }
        tryReset()
    },
    clearAllFilters: () => {
        // Wait for toolbar to settle so async default filters can appear before we clear
        cy.byTestID(genSelectors.refreshDrop).should('exist')
        const tryClick = (retries = 5): void => {
            cy.get('body').then($body => {
                if ($body.find('[data-test="clear-all-filters-button"]').length > 0) {
                    cy.byTestID("clear-all-filters-button").click({ force: true })
                } else if (retries > 0) {
                    cy.wait(500)
                    tryClick(retries - 1)
                }
            })
        }
        tryClick()
    },
    waitForLokiQuery: () => {
        cy.get("#refresh-button > span > svg").invoke('attr', 'style').should('contain', '0s linear 0s')
    },
    /**
     * Refresh until Traffic flows table has at least minRows.
     * Empty Loki results render `no-results-found` instead of `table-composable`.
     */
    waitForTableRows: (minRows = 1, options?: { attempts?: number; intervalMs?: number }) => {
        const maxAttempts = options?.attempts ?? 36
        const intervalMs = options?.intervalMs ?? 5000
        const attempt = (remaining: number): void => {
            cy.get('body').then($body => {
                const $table = $body.find('[data-test="table-composable"]')
                const rows = Number($table.attr('data-test-rows-count') || 0)
                if ($table.length > 0 && rows >= minRows) {
                    cy.byTestID('table-composable')
                        .should('have.attr', 'data-test-rows-count')
                        .and('satisfy', (v: string) => Number(v) >= minRows)
                    return
                }
                if (remaining <= 0) {
                    throw new Error(
                        `Timed out waiting for table-composable with >= ${minRows} rows ` +
                            `(found=${$table.length ? rows : 'no-results-found'})`
                    )
                }
                cy.byTestID(genSelectors.refreshBtn).click({ force: true })
                netflowPage.waitForLokiQuery()
                cy.wait(intervalMs)
                attempt(remaining - 1)
            })
        }
        attempt(maxAttempts)
    },
    dismissPoppers: () => {
        // The filter popper owns its Escape handler on the search input. Send Escape
        // there before blurring, otherwise its autocomplete suggestions can stay open.
        cy.get('body').then($body => {
            if ($body.find('#filter-popper').length > 0) {
                cy.get(filterSelectors.filterInput).type('{esc}', { force: true })
            }
        })

        // Blur any remaining focused control, then close other poppers/dropdowns.
        cy.get('body').then($body => {
            const focused = $body.find(':focus')
            if (focused.length) {
                cy.wrap(focused).blur({ force: true })
            }
        })
        cy.get('body').type('{esc}')
        cy.get('body').click('bottomRight', { force: true })
        cy.get('#filter-popper').should('not.exist')
        cy.get('#query-options-popper').should('not.exist')
        cy.get('#table-display-popper').should('not.exist')
        cy.get('#overview-display-popper').should('not.exist')
        cy.get('#topology-display-popper').should('not.exist')
    },
    selectSourceNS: (project: string) => {
        cy.get(filterSelectors.filterInput).type("src_namespace=" + project + '{enter}')
        netflowPage.dismissPoppers()
        cy.get('#src_namespace-0-toggle').should('contain.text', `${project}`)
    }
}


export const topologyPage = {
    isViewRendered: () => {
        cy.get('[data-surface="true"]').should('exist')
    },
    /**
     * Refresh-and-retry until at least minCount elements matching selector are
     * rendered in the topology. With the 15s auto-refresh stopped during
     * topology setup, a single scope/filter query can return before freshly
     * generated flows reach Loki; this re-issues the query instead of waiting
     * on a static graph. Mirrors netflowPage.waitForTableRows.
     */
    waitForTopologyData: (selector: string, minCount = 1, options?: { attempts?: number; intervalMs?: number }) => {
        const maxAttempts = options?.attempts ?? 12
        const intervalMs = options?.intervalMs ?? 5000
        const attempt = (remaining: number): void => {
            cy.get('body').then($body => {
                const found = $body.find(selector).length
                if (found >= minCount) {
                    return
                }
                if (remaining <= 0) {
                    throw new Error(
                        `Timed out waiting for topology data (${selector}): found=${found}, need >= ${minCount}`
                    )
                }
                cy.byTestID(genSelectors.refreshBtn).click({ force: true })
                netflowPage.waitForLokiQuery()
                cy.wait(intervalMs)
                attempt(remaining - 1)
            })
        }
        attempt(maxAttempts)
    },
    /**
    * Helper function to setup topology view with optional namespace filter
    * Navigates to topology tab, clears filters, optionally applies namespace filter, and sets display options
    * @param namespace - Optional namespace to filter topology view by
    */
    setupWithNamespaceFilter(namespace?: string) {
        cy.clearNetobservLocalStorage()
        netflowPage.visit()

        cy.get('#tabs-container').contains('Topology').click()

        // Wait for topology page to load
        cy.get('#drawer', { timeout: 30000 }).should('exist')
        cy.get('#drawer').should('not.be.empty')

        // Stop the 15s auto-refresh: scope/group changes trigger their own
        // queries, and the periodic full-graph re-render starves Cypress
        // interactions on grouped scopes (measured ~10x slower on the PF5
        // stack: topology_edges_labels took 43-60min with refresh left on,
        // while namespace-scoped tests in the same spec took ~30s).
        // The visit() above already waited for one complete data cycle.
        netflowPage.stopAutoRefresh()

        // Add filter for namespace if provided
        if (namespace) {
            cy.get(filterSelectors.filterInput).type("src_namespace=" + namespace + '{enter}')
            cy.get('#src_namespace-0-toggle').should('contain.text', `${namespace}`)
        }

        cy.byTestID("show-view-options-button").should('exist').click().then(() => {
            cy.contains('Display options').should('exist').click()
            cy.byTestID('layout-dropdown').click()
            cy.byTestID('Grid').click()
        })
        cy.byTestID(topologySelectors.metricsFunctionDrop).should('exist').click().get('#sum').click()
        cy.contains('Display options').should('exist').click()
    },
    selectScopeGroup: (scope?: string, group?: string) => {
        cy.contains('Display options').should('exist').click()
        if (scope) {
            cy.byTestID("scope-dropdown").click().byTestID(scope).click()
        }
        if (group) {
            cy.wait(5000)
            cy.byTestID("group-dropdown").click().byTestID(group).click()
        }
        cy.contains('Display options').should('exist').click()
    },
    getScopeURL(scope: string): string {
        return `**/flow/metrics**aggregateBy=${scope}*`
    },
    getResourceScopeGroupURL(groups: string): string {
        return `**/flow/metrics**groups=${groups}*`
    },
    getOwnerNode: (resourceType: string, resourceName: string, timeout: number = 60000) => {
        return cy.get(`g[data-id*="o=${resourceType}.${resourceName}"]`, { timeout })
    },
    selectGroupWithSlider: (group: Group) => {
        let selector
        switch (group) {
            case 'Node':
                selector = '#scope-step-0'
                break
            case 'Namespace':
                selector = '#scope-step-1'
                break
            case 'Owner':
                selector = '#scope-step-2'
                break
            case 'Resource':
                selector = '#scope-step-3'
                break
        }
        cy.get('#lastRefresh').invoke('text').then((lastRefresh) => {
            cy.get(`${selector} button`).click().then(slider => {
                // Grouping changes only re-query on the next refresh cycle;
                // with the auto-refresh stopped, trigger it explicitly.
                netflowPage.refreshNow()
                cy.get('#lastRefresh').invoke('text').should('not.eq', lastRefresh)
            })
        })
    }
}

export namespace pluginSelectors {
    export const next = 'footer button[type="submit"]'
    export const save = '[data-test=save-changes]'
    export const del = '[data-test-id=delete-resource-button]'
    export const confirmDel = '[data-test="confirm-action"]'
    export const openNetworkTraffic = '#open-network-traffic'
    export const editFlowcollector = '#edit-flow-collector'
    export const update = '[data-test-id=update-resource-button]'
    export const packetDropEnable = '[data-test-id=root_spec_agent_ebpf_features-PacketDrop]'
    export const lokiMode = '#root_spec_loki_mode-toggle'
    export const monolithicMode = '#root_spec_loki_mode-Monolithic'
    export const installDemoLoki = '[data-test="root_spec_loki_monolithic_installDemoLoki"]'
    export const wizardSubmit = '[data-test-id=flowcollector-wizard-consumption-submit]'
}

export namespace genSelectors {
    export const timeDrop = "time-range-dropdown-dropdown"
    export const refreshDrop = "refresh-dropdown-dropdown"
    export const refreshBtn = 'refresh-button'
    export const moreOpts = 'more-options-button'
    export const fullScreen = '[data-test=fullscreen-button]'
}

export namespace colSelectors {
    export const columnsModal = '#columns-modal'
    export const save = 'columns-save-button'
    export const resetDefault = 'columns-reset-button'
    export const mac = '#Mac'
    export const k8sOwner = '#K8S_OwnerObject'
    export const ipPort = '#AddrPort'
    export const protocol = '#Proto'
    export const icmpType = '#IcmpType'
    export const icmpCode = '#IcmpCode'
    export const srcNodeIP = '#SrcK8S_HostIP'
    export const srcNS = '#SrcK8S_Namespace'
    export const dstNodeIP = '#DstK8S_HostIP'
    export const direction = '#FlowDirection'
    export const bytes = '#Bytes'
    export const packets = '#Packets'
    export const recordType = '#RecordType'
    export const conversationID = '#_HashId'
    export const startTime = '#StartTime'
    export const flowRTT = '#TimeFlowRttMs'
    export const dscp = '#Dscp'
    export const dnsLatency = '#DNSLatency'
    export const dnsResponseCode = '#DNSResponseCode'
    export const dnsId = '#DNSId'
    export const dnsError = '#DNSErrNo'
    export const dnsName = '#DNSName'
    export const srcZone = '#SrcZone'
    export const dstZone = '#DstZone'
    export const clusterName = '#ClusterName'
    export const srcNetworkName = '#SrcNetworkName'
    export const dstNetworkName = '#DstNetworkName'
    export const srcSubnetLabel = '#SrcSubnetLabel'
    export const dstSubnetLabel = '#DstSubnetLabel'
    export const tlsVersion = '#TLSVersion'
    export const tlsCipherSuite = '#TLSCipherSuite'
    export const tlsGroup = '#TLSGroup'
    export const tlsTypes = '#TLSTypes'
    export const udns = '#Udns'
    export const dropBytes = '#PktDropBytes'
    export const dropPackets = '#PktDropPackets'
}

export namespace filterSelectors {
    export const filterNames = "#filters p"
    export const filterInput = '#filter-search-input input'
    export const filterDropdown = '[aria-label="Open advanced search"]'
    export const columnFilter = '#column-filter-toggle'
    export const destinationRadio = 'radio-destination'
    export const sourceRadio = '#radio-source'
    export const compareDropdown = '#filter-compare-toggle-button'
    export const biDirectional = '[data-test=bidirectional]'
}

export namespace querySumSelectors {
    export const queryStatsPanel = "#query-summary"
    export const flowsCount = "#flowsCount"
    export const bytesCount = "#bytesCount"
    export const packetsCount = "#packetsCount"
    export const bpsCount = "#bytesPerSecondsCount"
    export const avgRTT = "#rttAvg"
    export const dnsAvg = "#dnsAvg"
    export const droppedBytesCount = "#pktDropBytesCount"
    export const droppedBpsCount = "#pktDropBytesPerSecondsCount"
    export const droppedPacketsCount = "#pktDropPacketsCount"
}

// Helper functions for topology selectors
const topoLayer = (layerId: string): string => `[data-layer-id="${layerId}"]`;
const topoSvg = (attr: 'type' | 'kind', value: string, modifier: string = ''): string =>
    `g[data-${attr}="${value}"]${modifier}`;
const topoToggle = (toggleId: string): string => `#${toggleId}-switch`;

export namespace topologySelectors {
    export const metricsFunctionDrop = 'metricFunction-dropdown'
    export const metricsFunction = '#metricFunction'
    export const metricTypeDrop = 'metricType-dropdown'
    export const metricType = '#metricType'
    export const optsClose = '[aria-label="Close drawer panel"]'
    export const nGroups = topoLayer('groups') + ' > g'
    export const group = topoSvg('type', 'group')
    export const node = topoSvg('kind', 'node', ':empty')
    export const edge = topoSvg('kind', 'edge')
    export const groupLayer = topoLayer('groups')
    export const defaultLayer = topoLayer('default')
    export const groupToggle = topoToggle('group-collapsed')
    export const edgeToggle = topoToggle('edges')
    export const labelToggle = topoToggle('edges-tag')
    export const badgeToggle = topoToggle('badge')
    export const groupEdgesToggle = topoToggle('group-edges')
    export const emptyToggle = topoToggle('empty')
}

export namespace overviewSelectors {
    export const panelsModal = '#overview-panels-modal'
    export const resetDefault = 'panels-reset-button'
    export const save = 'panels-save-button'
    export const cancel = 'panels-cancel-button'
    export const typeDrop = 'type-dropdown'
    export const scopeDrop = 'scope-dropdown'
    export const truncateDrop = 'truncate-dropdown'
    export const managePanelsList = ['Top X average bytes rates (donut)', 'Top X bytes rates stacked with total (bars and lines)', 'Top X average packets rates (donut)', 'Top X packets rates stacked with total (bars and lines)']
    export const managePacketDropPanelsList = ['Top X packet dropped state stacked with total (donut or bars and lines)', 'Top X packet dropped cause stacked with total (donut or bars and lines)', 'Top X average dropped bytes rates (donut)', 'Top X dropped bytes rates stacked with total (bars and lines)', 'Top X average dropped packets rates (donut)', 'Top X dropped packets rates stacked with total (bars and lines)']
    export const manageDNSTrackingPanelsList = ['Top X DNS response code with total (donut or bars and lines)', 'Top X average DNS latencies with overall (donut or lines)', 'Bottom X minimum DNS latencies with overall (donut or lines)', 'Top X maximum DNS latencies with overall (donut or lines)', 'Top X 90th percentile DNS latencies with overall (donut or lines)']
    export const manageFlowRTTPanelsList = ['Top X average TCP smoothed Round Trip Time with overall (donut or lines)', 'Bottom X minimum TCP smoothed Round Trip Time with overall (donut or lines)', 'Top X maximum TCP smoothed Round Trip Time with overall (donut or lines)', 'Top X 90th percentile TCP smoothed Round Trip Time with overall (donut or lines)', 'Top X 99th percentile TCP smoothed Round Trip Time with overall (donut or lines)']
    export const manageTLSTrackingPanelsList = ['TLS usage (donut or lines)', 'TLS usage per version (donut or lines)', 'TLS usage per group (donut or lines)', 'TLS usage per cipher suite (donut or lines)']
    // Default view panels (generic)
    export const defaultPanels = ['Top 5 average bytes rates', 'Top 5 bytes rates stacked with total']
    // Feature view presets — must match viewPresets in web/src/model/views.ts
    export const defaultPacketDropPanels = [
        'Top 5 average dropped packets rates',
        'Top 5 dropped packets rates stacked with total',
        'Top 5 packet dropped state stacked with total',
        'Top 5 packet dropped cause stacked with total',
        'Top 5 average dropped bytes rates',
        'Top 5 dropped bytes rates stacked with total'
    ]
    export const defaultDNSTrackingPanels = [
        'Top 5 average DNS latencies with overall',
        'Top 5 90th percentile DNS latencies',
        'Top 5 99th percentile DNS latencies',
        'Top 5 maximum DNS latencies',
        'Top 5 DNS name',
        'Top 5 DNS response code'
    ]
    export const defaultFlowRTTPanels = [
        'Top 5 average TCP smoothed Round Trip Time with overall',
        'Top 5 90th percentile TCP smoothed Round Trip Time',
        'Top 5 99th percentile TCP smoothed Round Trip Time',
        'Top 5 maximum TCP smoothed Round Trip Time',
        'Bottom 5 minimum TCP smoothed Round Trip Time'
    ]
    export const defaultTLSTrackingPanels = [
        'TLS usage',
        'TLS per version',
        'TLS per group',
        'TLS per cipher suite'
    ]
    export const allPanels = defaultPanels.concat(['Top 5 average packets rates', 'Top 5 packets rates'])
    // After "Select all" on a feature-only FC, generic rate panels are also selected
    export const allDNSTrackingPanels = defaultDNSTrackingPanels.concat(['Bottom 5 minimum DNS latencies'])
    export const allTLSTrackingPanels = [
        'TLS usage (network flows per second)',
        'TLS per version (network flows per second)',
        'TLS per group (network flows per second)',
        'TLS per cipher suite (network flows per second)'
    ]
    // all packet drop panels and flowRTT panels are displayed by default
    export const allPacketDropPanels = defaultPacketDropPanels
    export const allFlowRTTPanels = defaultFlowRTTPanels
}

export const loadTimes = {
    "overview": 11000,
    "table": 6500,
    "topology": 6500
}

export const memoryUsage = {
    "overview": 500,
    "table": 600,
    "topology": 600
}

export namespace viewSelectors {
    export const container = '[data-test="view-selector-container"]'
    export const dropdown = '[data-test="view-selector-dropdown"]'
    export const allTraffic = '#view-option-all'
    export const packetDrops = '#view-option-pktdrop'
    export const dnsLatency = '#view-option-dns'
    export const flowRTT = '#view-option-rtt'
    export const tlsTracking = '#view-option-tls'
    export const udnMapping = '#view-option-udn'
    export const networkEvents = '#view-option-networkEvents'
    export const packetTranslation = '#view-option-packetTranslation'
}

export namespace histogramSelectors {
    export const timeRangeContainer = "#chart-histogram .histogram-range-container"
    export const zoomin = '[data-test="histogram-zoom-in"]'
    export const zoomout = '[data-test="histogram-zoom-out"]'
    export const singleRightShift = '[data-test="histogram-single-right"]'
    export const doubleRightShift = '[data-test="histogram-double-right"]'
    export const singleLeftShift = '[data-test="histogram-single-left"]'
    export const doubleLeftShift = '[data-test="histogram-double-left"]'
}

Cypress.Commands.add('checkPanelsNum', (panels = 2) => {
    cy.get('#overview-flex', { timeout: 60000 }).find('.overview-card').its('length').should('eq', panels);
});

Cypress.Commands.add('checkPanel', (panelName) => {
    cy.get('#overview-flex', { timeout: 60000 }).should('exist')
    for (let i = 0; i < panelName.length; i++) {
        cy.get('#overview-flex').contains(panelName[i], { timeout: 120000 })
    }
    cy.get('[data-test-metrics]', { timeout: 120000 }).its('length').should('gt', 0)
});

Cypress.Commands.add('checkPopItems', (id, names) => {
    for (let i = 0; i < names.length; i++) {
        cy.get(id).contains('label', names[i]).should('exist');
    }
});

Cypress.Commands.add('openPanelsModal', () => {
    cy.showAdvancedOptions();
    cy.get('#manage-overview-panels-button').click();
    cy.get('#overview-panel-management').should('exist');
});

Cypress.Commands.add('openColumnsModal', () => {
    cy.showAdvancedOptions();
    cy.get('#manage-columns-button').click();
    cy.get('#table-column-management').should('exist');
});

Cypress.Commands.add('selectAndVerifyColumns', (columnSelectors: string[]) => {
    // Open the columns modal
    cy.openColumnsModal().then(() => {
        cy.get(colSelectors.columnsModal).should('be.visible');

        // Check each column
        columnSelectors.forEach(selector => {
            cy.get(selector).check();
        });

        // Save the modal
        cy.byTestID(colSelectors.save).click();
    });

    // Reload to verify column selection persists
    cy.reload();

    // Verify columns appear in table after reload
    cy.byTestID('table-composable').should('exist').within(() => {
        columnSelectors.forEach(selector => {
            cy.get(selector).should('exist');
        });
    });
});

Cypress.Commands.add('checkQuerySummary', (selector: string, options?: Partial<Cypress.Timeoutable>) => {
    // Uses .should() (retryable) so async-populated summary values don't flake.
    // parseFloat handles formats: "123 ms", "123+ ms", "1.5k ms", "1.5k+ ms"
    cy.get(selector, options).should($el => {
        expect(parseFloat($el.text())).to.be.greaterThan(0)
    })
});

Cypress.Commands.add('changeQueryOption', (name: string) => {
    cy.byTestID('query-options-dropdown').click();
    cy.get('#query-options-popper').contains(name).click();
    cy.byTestID('query-options-dropdown').click();
});

Cypress.Commands.add('visitNetflowTrafficTab', (page) => {
    cy.visit(page)
    cy.get('tbody tr', { timeout: 30000 }).should('have.length.greaterThan', 0)
    cy.get('tbody tr').first().find('td').first().find('a').click()

    // The plugin's Network Traffic tab is injected once the console registers
    // the plugin; on slow consoles it can miss the first render of the detail
    // page (seen intermittently on workloads and VMI runs). Reload the detail
    // page once before failing.
    cy.get('body').then($body => {
        if ($body.find('[data-test-id="horizontal-link-Network Traffic"]').length === 0) {
            cy.log('Network Traffic tab missing on first render, reloading detail page')
            cy.reload()
        }
    })
    cy.byLegacyTestID('horizontal-link-Network Traffic', { timeout: 60000 }).should('exist').click()

    // validate netflow-traffic page shows values
    cy.checkNetflowTraffic()
});

Cypress.Commands.add('checkNetflowTraffic', (loki = "Enabled") => {
    // Ensure auto-refresh is active so Loki queries are retried automatically.
    // When navigating from another page (e.g. Health → Inspect network traffic)
    // auto-refresh may not be set, causing Loki startup errors to persist.
    netflowPage.setAutoRefresh()

    // overview panels
    cy.get('#tabs-container').contains('Overview').click({ force: true })
    netflowPage.waitForLokiQuery()
    cy.checkPanel(overviewSelectors.defaultPanels)

    // table view
    if (loki == "Disabled") {
        // verify netflow traffic page is disabled
        cy.get('li.tableTabButton').should('exist').should('have.class', 'pf-m-disabled')
    }
    else {
        cy.get('#tabs-container').contains('Traffic flows').click({ force: true })
        netflowPage.waitForLokiQuery()
        // Allow extra time: Loki ingester may still be warming up even after
        // pod Ready; auto-refresh retries queries every 15s so 120s ≈ 8 cycles
        cy.byTestID("table-composable", { timeout: 120000 }).should('exist')
    }

    // topology view
    cy.get('#tabs-container').contains('Topology').click({ force: true })
    cy.wait(2000)
    cy.get('#drawer', { timeout: 60000 }).should('not.be.empty')
});
