/// <reference types="cypress" />

describe('health-bgp', () => {
  beforeEach(() => {
    cy.visit('/console-network-health');
  });

  it('shows BGP Global and Peers tabs with mocked alerts', () => {
    cy.get('[data-test="health-context-tab-bgp"]', { timeout: 60000 }).should('be.visible').click();
    cy.get('[data-test="health-bgp-summary"]', { timeout: 60000 }).should('be.visible');
    cy.get('[data-test="health-summary-netobserv-label"]').should('not.exist');
    cy.contains('BGP/BFD session alerts').should('be.visible');
    cy.get('[data-test="health-bgp-tab-global"]', { timeout: 60000 }).should('be.visible');
    cy.get('[data-test="health-bgp-tab-peers"]', { timeout: 60000 }).should('be.visible');
    // All mocked frr-k8s alerts carry a peer label, so the Global view is healthy.
    cy.get('[data-test="health-bgp-global-healthy"]', { timeout: 60000 }).should('be.visible');
    cy.get('[data-test="health-bgp-tab-peers"]').click();
    cy.get('[data-test="health-bgp-content"]', { timeout: 60000 }).should('be.visible');
    cy.contains('BGP/BFD alerts per peer').should('be.visible');
    cy.get('[data-test="health-card-10.0.45.12"]', { timeout: 60000 }).should('be.visible').find('button').click();
    cy.get('[data-test="health-drawer-content"]', { timeout: 60000 }).should('be.visible');
    cy.contains('BGP session to peer 10.0.45.12 is down').should('be.visible');
  });

  it('keeps BGP alerts out of the NetObserv scored context', () => {
    cy.get('[data-test="health-context-tab-netobserv"]', { timeout: 60000 }).should('be.visible').click();
    cy.get('[data-test="health-bgp-content"]').should('not.exist');
    cy.contains('BGPSessionDown').should('not.exist');
  });

  it('shows BGP alert information drawer on BGP tab', () => {
    cy.get('[data-test="health-context-tab-bgp"]', { timeout: 60000 }).click();
    cy.get('[data-test="health-bgp-info-button"]').should('be.visible').click();
    cy.get('[data-test="health-bgp-info-drawer"]', { timeout: 60000 }).should('be.visible');
    cy.contains('Understanding BGP/BFD Alerts').should('be.visible');
    cy.contains('Not included in the NetObserv health score').should('be.visible');
    cy.contains('BGPSessionDown').should('be.visible');
  });
});
