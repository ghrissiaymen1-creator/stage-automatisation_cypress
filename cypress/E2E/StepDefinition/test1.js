import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import vsObjects from "../PageObject/vsObjects"; 

Then(`I should see elements`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vsObjects.thankyou_news_featured_text).should('be.visible')

});

Then(`Footer Navigation elements should be visible`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(vsObjects.github_btn).should('be.visible')
    cy.get(vsObjects.x_btn).should('be.visible')
    cy.get(vsObjects.Bluesky_btn).should('be.visible')
    cy.get(vsObjects.bsky_btn).should('be.visible')
    cy.get(vsObjects.reddit_btn).should('be.visible')
    cy.get(vsObjects.podcast_btn).should('be.visible')
    cy.get(vsObjects.instagram_btn).should('be.visible')
    cy.get(vsObjects.tiktok_btn).should('be.visible')
    cy.get(vsObjects.youtube_btn).should('be.visible')
    cy.get(vsObjects.support_btn).should('be.visible').and('contain.text', 'Support')
    cy.get(vsObjects.privacy_btn).should('be.visible').and('contain.text', 'Privacy')
    cy.get(vsObjects.manage_cookies_btn).should('be.visible').and('contain.text', 'Manage Cookies')
    cy.get(vsObjects.terms_of_use_btn).should('be.visible').and('contain.text', 'Terms of Use')
    cy.get(vsObjects.licence_btn).should('be.visible').and('contain.text', 'License')
    cy.get(vsObjects.tik_croix_btn).should('be.visible')
    cy.get(vsObjects.your_privacy_choices_btn).should('be.visible').and('contain.text', 'Your Privacy Choices')
    cy.get(vsObjects.consumer_health_btn).should('be.visible').and('contain.text', 'Consumer Health Privacy')

});
