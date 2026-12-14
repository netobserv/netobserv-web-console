/// <reference types="cypress" />

import * as c from '../../support/const'

describe('netflow-table', () => {
  function reload(clearCache = true) {
    cy.openNetflowTrafficPage(clearCache);
    //move to table view
    cy.get('.tableTabButton').click();
    //clear default app filters
    if (clearCache === true) {
      cy.get('#clear-all-filters-button').click();
    }
  }

  beforeEach(() => {
    reload();
  });

  it('displays table and rows', () => {
    cy.get('#table-container').should('exist');
    //expect 50 results without filters
    cy.get('#table-container').find('tr').its('length').should('be.gte', 50);
    cy.get('#flowsCount').contains('+ Flows');

    cy.addFilter('namespace', c.namespace);
    cy.addFilter('name', c.pod);
    cy.changeQueryOption('1000');
    cy.clickShowDuplicates();
    cy.changeTimeRange('Last 1 day');
  });

  it('keeps advanced search and its filter menu usable in a short viewport', () => {
    cy.viewport(720, 460);
    cy.get('[aria-label="Open advanced search"]').click();
    cy.get('#filter-popper').should($panel => {
      const bounds = $panel[0].getBoundingClientRect();
      const view = $panel[0].ownerDocument.defaultView!;
      expect(bounds.left).to.be.at.least(0);
      expect(bounds.right).to.be.at.most(view.innerWidth);
      expect(bounds.top).to.be.at.least(0);
      expect(bounds.bottom).to.be.at.most(view.innerHeight);
    });

    cy.get('#column-filter-toggle').click();
    cy.get('#column-filter-dropdown').find('#namespace').click();
    cy.get('#filter-popper').should('be.visible');
    cy.get('#autocomplete-container').should($container => {
      const container = $container[0].getBoundingClientRect();
      const menuButton = $container[0].ownerDocument.querySelector('#autocomplete-menu-button')!;
      const button = menuButton.getBoundingClientRect();
      const icon = menuButton.querySelector('svg')!.getBoundingClientRect();
      expect(button.left).to.be.at.least(container.right);
      expect(button.top).to.be.closeTo(container.top, 0.5);
      expect(button.bottom).to.be.closeTo(container.bottom, 0.5);
      expect(icon.left + icon.width / 2).to.be.closeTo(button.left + button.width / 2, 0.5);
      expect(icon.top + icon.height / 2).to.be.closeTo(button.top + button.height / 2, 0.5);
    });
    cy.get('#add-form-filter').scrollIntoView().should('be.visible');
  });



  it('manage columns', () => {
    //first open modal
    cy.openColumnsModal();

    //Unselect all columns
    cy.get('#columns-modal').contains('Select all').click();
    cy.get('#columns-modal').contains('Unselect all').click();

    //Select column using checkboxes
    cy.checkPopupItems('#columns-modal', ['StartTime', 'K8S_Object', 'AddrPort', 'Packets']);

    //Save
    cy.get('#columns-modal').contains('Save').click();
    //Should not have nested columns and have 4 columns
    cy.checkColumns(0, 4);

    //reload the page without clearing cache
    reload(false);

    //Should have remembered the columns
    cy.checkColumns(0, 4);

    //reopen modal
    cy.openColumnsModal();

    //Select all columns
    cy.get('#columns-modal').contains('Select all').click();

    //Save
    cy.get('#columns-modal').contains('Save').click();
    cy.checkColumns(c.availableColumnGroupCount, c.availableColumnCount);

    //reopen modal
    cy.openColumnsModal();

    //Unselect all columns
    cy.get('#columns-modal').contains('Unselect all').click();

    //Save should be disabled
    cy.get('#columns-modal').contains('Save').should('be.disabled');

    //Select some columns
    cy.selectPopupItems('#columns-modal', ['Start Time', 'Names', 'Packets']);

    //Save new columns
    cy.get('#columns-modal').contains('Save').click();

    //Should not have nested columns and have 3 columns
    cy.checkColumns(0, 3);

    //reopen modal
    cy.openColumnsModal();

    //add End Time, Owners, Ports
    //remove Packets
    cy.selectPopupItems('#columns-modal', ['End Time', 'Owners', 'Ports', 'Packets']);

    //Save new columns
    cy.get('#columns-modal').contains('Save').click();

    //Should not have nested columns and have 5 columns
    cy.checkColumns(0, 5);

    //reopen modal
    cy.openColumnsModal();

    //Restore default columns
    cy.get('#columns-modal').contains('Restore default columns').click();

    //Save default columns
    cy.get('#columns-modal').contains('Save').click();
    cy.checkColumns();
  });

  it('sort columns', () => {
    //TODO: check data after each sort
    cy.sortColumn('Name');
    cy.sortColumn('Namespace');
    cy.sortColumn('Port');
    cy.sortColumn('Packets');
  });
})
