it('mon produit ajouter au pannier global- probleme de quantité', () => {
  cy.visit('http://localhost:4200/#/login')

  cy.get('input[formcontrolname="username"]').type('test2@test.fr')
  cy.get('input[formcontrolname="password"]').type('testtest')
  cy.contains('button', 'Se connecter').click()

  cy.url().should('include', '#/')

  // Produit affiché actuellement
  cy.get('.product, .card, a[href*="/product"], button', { timeout: 10000 })
    .eq(3)
    .should('be.visible')
    .click()

  cy.url().should('include', '/products/')
  cy.screenshot('test5-produit-avant-ajout')

  // Ajout au panier
  cy.contains('Ajouter au panier')
    .should('be.visible')
    .click()

  // Panier global
  cy.visit('http://localhost:4200/#/cart')
  cy.screenshot('test5-panier-global-produit-rupture')

  // Log texte du panier
  cy.get('body').invoke('text').then((text) => {
    cy.log('PANIER GLOBAL : ' + text.replace(/\s+/g, ' ').trim())
  })
})
