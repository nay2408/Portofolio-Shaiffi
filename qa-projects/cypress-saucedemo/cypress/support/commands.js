Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  cy.visit('/');
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains('.inventory_item', productName).within(() => {
    cy.get('button').click();
  });
});
