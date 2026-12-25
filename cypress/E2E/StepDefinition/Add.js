import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import AddObjects from '../PageObject/AddPageObjects'


//var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`I navigate to product page`, () => {
    // [Given] Sets up the initial state of the system.
    cy.visit(AddObjects.UrlProduct);
});

When(`I select product options and add to cart`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(AddObjects.Ceintureobtn).first().click();
    cy.get(AddObjects.QuantiteInput).should('be.visible').clear().type(1);
    cy.get(AddObjects.AddBtn).first().click();
    

});



Then(`product should be added`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(AddObjects.BarNotificationSuccess).should('be.visible');
    cy.get(AddObjects.shoppingCartLink).click();
    cy.get(AddObjects.CartItemName).should('be.visible');
    
});