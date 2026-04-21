it('Ajout d’un produit disponible au panier', () => {
  cy.visit('http://localhost:4200/#/login')
  cy.get('input[formcontrolname="username"]').type('test2@test.fr')
  cy.get('input[formcontrolname="password"]').type('testtest')
  cy.contains('button', 'Se connecter').click()

  cy.url().should('include', '#/')

  cy.get('.product, .card, a[href*="/product"], button').eq(3).click()

  cy.contains('Ajouter au panier').click()

  cy.contains(/panier|article/i).should('be.visible')
 
})
