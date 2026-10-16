import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import vsObjects from "../PageObject/vsObjects";
Given(`I navigate to x`, () => {
    // [Given] Sets up the initial state of the system.
    cy.visit(vsObjects.url)
});

Then(`I should see elements`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vsObjects.thankyou_news_featured_text).should('be.visible')

});

Then(`Header Navigation elements should be visible`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vsObjects.features_btn).should('be.visible').and('contain.text', 'Features')
    cy.get(vsObjects.Docs_btn).should('be.visible').and('contain.text', 'Docs')
    cy.get(vsObjects.Release_notes_btn).should('be.visible').and('contain.text', 'Release notes')
    cy.get(vsObjects.Learn_btn).should('be.visible').and('contain.text', 'Learn')
    cy.get(vsObjects.Blog_btn).should('be.visible').and('contain.text', 'Blog')
    cy.get(vsObjects.Community_btn).should('be.visible').and('contain.text', 'Community')
});

