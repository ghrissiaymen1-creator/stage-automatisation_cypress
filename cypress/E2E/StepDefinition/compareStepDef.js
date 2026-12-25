import ComparePageObjects from '../PageObject/comparePageObjects';

var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');



When(`I select two products to compare`, () => {
    cy.get(ComparePageObjects.product1).click();
    cy.get(ComparePageObjects.AddCompareBtn1).click();
    cy.visit(ComparePageObjects.UrlProduct);
    cy.get(ComparePageObjects.product2).click();
    cy.get(ComparePageObjects.AddCompareBtn2).click();
});

Then(`I should see the compare products list`, () => {
    cy.get(ComparePageObjects.product1NameCell).should('contain.text', 'Casual Golf Belt');
    cy.get(ComparePageObjects.product2NameCell).should('contain.text', 'Blue Jeans');
});


