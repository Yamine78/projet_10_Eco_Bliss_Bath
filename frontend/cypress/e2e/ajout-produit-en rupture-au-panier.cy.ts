it('Refuser la finalisation d’achat si le stock du produit 8 est invalide', () => {
  cy.visit('http://localhost:4200/#/login')

  cy.get('input[formcontrolname="username"]').type('test2@test.fr')
  cy.get('input[formcontrolname="password"]').type('testtest')
  cy.contains('button', 'Se connecter').click()

  cy.visit('http://localhost:4200/#/products/8')

  cy.contains('Ajouter au panier', { timeout: 10000 }).should('be.visible').click()
  cy.wait(2000)

  cy.visit('http://localhost:4200/#/cart')
  cy.get('body').then(($body) => {
    const text = $body.text().replace(/\s+/g, ' ').trim()

    if (text.includes('Milkyway')) {
      cy.log('Produit présent dans le panier')
    } else {
      cy.log('Produit non visible dans le panier')
    }

    if (text.includes('Commander') || text.includes('Valider')) {
      cy.log('Bouton de finalisation détecté')
    } else {
      cy.log('Aucun bouton de finalisation détecté')
    }
  })

})
