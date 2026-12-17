describe('Connexion et gestion de session', () => {
  it('connecte standard_user et affiche le catalogue', () => {
    cy.login();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
    cy.get('.inventory_item').should('have.length', 6);
  });

  it('refuse un mot de passe incorrect avec un message générique', () => {
    cy.login('standard_user', 'mauvais_mot_de_passe');
    cy.get('[data-test="error"]').should(
      'contain',
      'Username and password do not match any user in this service'
    );
    cy.url().should('not.include', '/inventory.html');
  });

  it('refuse locked_out_user', () => {
    cy.login('locked_out_user', 'secret_sauce');
    cy.get('[data-test="error"]').should('contain', 'Sorry, this user has been locked out.');
    cy.url().should('not.include', '/inventory.html');
  });

  it('affiche une erreur si le nom d’utilisateur est vide', () => {
    cy.visit('/');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });

  it('affiche une erreur si le mot de passe est vide', () => {
    cy.visit('/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('contain', 'Password is required');
  });
});
