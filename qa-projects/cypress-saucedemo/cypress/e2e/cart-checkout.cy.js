describe('Panier et tunnel de commande', () => {
  beforeEach(() => {
    cy.login();
    cy.addProductToCart('Sauce Labs Backpack');
    cy.addProductToCart('Sauce Labs Bike Light');
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
  });

  it('affiche les deux produits dans le panier', () => {
    cy.get('.cart_item').should('have.length', 2);
    cy.get('.cart_item').should('contain', 'Sauce Labs Backpack');
    cy.get('.cart_item').should('contain', 'Sauce Labs Bike Light');
  });

  it('retire un produit du panier', () => {
    cy.contains('.cart_item', 'Sauce Labs Backpack').within(() => {
      cy.contains('button', 'Remove').click();
    });
    cy.get('.cart_item').should('have.length', 1);
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('bloque la commande si le prénom est vide', () => {
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('contain', 'First Name is required');
  });

  it('termine un parcours de commande complet', () => {
    cy.fixture('checkout').then((customer) => {
      cy.get('[data-test="checkout"]').click();
      cy.get('[data-test="firstName"]').type(customer.firstName);
      cy.get('[data-test="lastName"]').type(customer.lastName);
      cy.get('[data-test="postalCode"]').type(customer.postalCode);
      cy.get('[data-test="continue"]').click();
      cy.url().should('include', '/checkout-step-two.html');
      cy.get('.summary_total_label').should('contain', 'Total');
      cy.get('[data-test="finish"]').click();
      cy.url().should('include', '/checkout-complete.html');
      cy.get('.complete-header').should('contain', 'Thank you for your order!');
    });
  });
});
