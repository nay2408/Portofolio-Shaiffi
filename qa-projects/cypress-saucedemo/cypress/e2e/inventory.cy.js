describe('Catalogue et panier', () => {
  beforeEach(() => {
    cy.login();
  });

  it('affiche les 6 produits du catalogue', () => {
    cy.get('.inventory_item').should('have.length', 6);
    cy.get('.inventory_item_name').each(($el) => {
      expect($el.text().trim()).to.not.equal('');
    });
  });

  it('trie les produits par nom A-Z', () => {
    cy.get('[data-test="product-sort-container"]').select('az');
    cy.get('.inventory_item_name').then(($items) => {
      const names = [...$items].map((el) => el.textContent.trim());
      const sorted = [...names].sort((a, b) => a.localeCompare(b));
      expect(names).to.deep.equal(sorted);
    });
  });

  it('trie les produits par nom Z-A', () => {
    cy.get('[data-test="product-sort-container"]').select('za');
    cy.get('.inventory_item_name').then(($items) => {
      const names = [...$items].map((el) => el.textContent.trim());
      const sorted = [...names].sort((a, b) => b.localeCompare(a));
      expect(names).to.deep.equal(sorted);
    });
  });

  it('trie les produits par prix croissant', () => {
    cy.get('[data-test="product-sort-container"]').select('lohi');
    cy.get('.inventory_item_price').then(($prices) => {
      const prices = [...$prices].map((el) => Number(el.textContent.replace('$', '')));
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('trie les produits par prix décroissant', () => {
    cy.get('[data-test="product-sort-container"]').select('hilo');
    cy.get('.inventory_item_price').then(($prices) => {
      const prices = [...$prices].map((el) => Number(el.textContent.replace('$', '')));
      const sorted = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('ajoute un produit et met à jour le badge du panier', () => {
    cy.addProductToCart('Sauce Labs Backpack');
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('ajoute deux produits et cumule le badge du panier', () => {
    cy.addProductToCart('Sauce Labs Backpack');
    cy.addProductToCart('Sauce Labs Bike Light');
    cy.get('.shopping_cart_badge').should('have.text', '2');
  });
});
