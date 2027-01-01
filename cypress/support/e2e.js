Cypress.Commands.add("clearCart", () => {
  cy.visit("https://demowebshop.tricentis.com/cart");

  cy.get("body").then(($body) => {
    const removeButtons = $body.find('input[name="removefromcart"]');

    if (removeButtons.length) {
      cy.wrap(removeButtons).check({ force: true });
      cy.get('input[name="updatecart"]').click();
    }
  });
});
