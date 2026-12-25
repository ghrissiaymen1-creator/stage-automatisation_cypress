import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import vsObjects from "../PageObject/vsObjects"; 


Then(`Footer Navigation elements should be visible`, () => {
    cy.get(vsObjects.github_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.github_btn)
    cy.get(vsObjects.x_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.x_btn)
    cy.get(vsObjects.linkedin_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.linkedin_btn)
    cy.get(vsObjects.bsky_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.bsky_btn)
    cy.get(vsObjects.reddit_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.reddit_btn)
    cy.get(vsObjects.podcast_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.podcast_btn)
    cy.get(vsObjects.instagram_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.instagram_btn)
    cy.get(vsObjects.tiktok_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.tiktok_btn)
    cy.get(vsObjects.youtube_href).should('be.visible').find('img').should('have.attr', 'alt',vsObjects.youtube_btn)
    cy.get(vsObjects.support_btn).should('be.visible').and('contain.text', 'Support')
    cy.get(vsObjects.privacy_btn).should('be.visible').and('contain.text', 'Privacy')
    cy.get(vsObjects.manage_cookies_btn).should('be.visible').and('contain.text', 'Manage Cookies')
    cy.get(vsObjects.terms_of_use_btn).should('be.visible').and('contain.text', 'Terms of Use')
    cy.get(vsObjects.licence_btn).should('be.visible').and('contain.text', 'License')
    cy.get(vsObjects.tik_croix_btn).should('be.visible')
    cy.get(vsObjects.your_privacy_choices_btn).should('be.visible').and('contain.text', 'Your Privacy Choices')
    cy.get(vsObjects.consumer_health_btn).should('be.visible').and('contain.text', 'Consumer Health Privacy')

});
