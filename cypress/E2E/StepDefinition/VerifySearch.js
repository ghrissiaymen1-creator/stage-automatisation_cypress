var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');
const { default: VerifySearch } = require('../PageObject/VerifySearchPageObjects');

When(`I enter {string} in the search box and click search`, (keyword) => {
    cy.get(VerifySearch.searchType).should('be.visible').click().type(keyword);
    cy.get(VerifySearch.searchBtn).should('be.visible').click();
});

Then(`Search Result should contain {string}`, (expected_product) => {
    cy.get(VerifySearch.searchTitle).should('contain', expected_product);
});