describe('Affichage produits', () => {

  it('afficher les produits sur la page', () => {

  
    cy.intercept('GET', '**/products/**').as('getProducts');

    
    cy.visit('http://localhost:4200');

   
    cy.wait('@getProducts');

   
    cy.get('img').should('have.length.greaterThan', 0);

    cy.contains(/consulter/i).should('exist');

  });

});