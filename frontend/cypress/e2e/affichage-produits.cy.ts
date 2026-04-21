describe('Affichage produits', () => {

  it('afficher les produits sur la page', () => {

    // 1. INTERCEPT AVANT
    cy.intercept('GET', '**/products/**').as('getProducts');

    
    cy.visit('http://localhost:4200');

    // 3. attendre l' API
    cy.wait('@getProducts');

    // 4.  vérifications simples du test
    cy.get('img').should('have.length.greaterThan', 0);

    cy.contains(/consulter/i).should('exist');

  });

});