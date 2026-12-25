import endToEndShoppingPageObject from '../PageObject/endToEndShoppingPageObjects';

var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');


Given('I am logged in via API session cookie', () => {
  cy.env(['DWS_EMAIL', 'DWS_PASSWORD']).then(({ DWS_EMAIL, DWS_PASSWORD } = {}) => {
    cy.loginByApi(
      DWS_EMAIL,
      DWS_PASSWORD
    );
  });
}); 

When(`I am on the checkout page`, () => {
    cy.get(endToEndShoppingPageObject.checkBox).should('be.visible').check();
    cy.get(endToEndShoppingPageObject.checkoutBtn).click();
});

When(`I enter shipping and payment details and confirm the payment`, () => {
    cy.get(endToEndShoppingPageObject.billingAdresseDropdown).select(endToEndShoppingPageObject.billingOptinTwo);
    cy.get(endToEndShoppingPageObject.firstNameInput).clear().type('Ahmed');
    cy.get(endToEndShoppingPageObject.lastNameInput).clear().type('zitouni');
    cy.get(endToEndShoppingPageObject.emailInput).clear().type('ahmed.zitouni@gmail.com');
    cy.get(endToEndShoppingPageObject.countryDropdownList).select(endToEndShoppingPageObject.countryOption);
    cy.get(endToEndShoppingPageObject.statedropDownList).select(endToEndShoppingPageObject.stateOption);
    cy.get(endToEndShoppingPageObject.cityInput).clear().type('Marseille');
    cy.get(endToEndShoppingPageObject.adresse1Input).clear().type('1');
    cy.get(endToEndShoppingPageObject.zipCodeInput).clear().type('13001');
    cy.get(endToEndShoppingPageObject.phoneNumberInput).clear().type('+33600000000');
    cy.get(endToEndShoppingPageObject.continueBtn).click(); 
    cy.get(endToEndShoppingPageObject.shippingContinueBtn).click();
    cy.get(endToEndShoppingPageObject.shipppingMethodRadion).check();
    cy.get(endToEndShoppingPageObject.shippingMethodContinueBtn).click();
    cy.get(endToEndShoppingPageObject.paymentMethodRadio).check();
    cy.get(endToEndShoppingPageObject.paymentMethodContinueBtn).click();
    cy.get(endToEndShoppingPageObject.paymentInformationMessage).should('be.visible').and('contain', 'You will pay by COD');
    cy.get(endToEndShoppingPageObject.paymentInformationContinueBtn).click();
    cy.get(endToEndShoppingPageObject.confirmOrderBtn).click();

});

Then(`I should see order confirmation`, () => {
    cy.get(endToEndShoppingPageObject.successMessage).should('be.visible').and('contain', 'Your order has been successfully processed!');
    cy.get(endToEndShoppingPageObject.successMessageBtn).click();
});

Then(`I log out from the application`, () => {
    cy.get('a[href="/logout"]').should('be.visible').click();
    cy.get(endToEndShoppingPageObject.logInBtn).should('be.visible').and('contain', 'Log in');
});