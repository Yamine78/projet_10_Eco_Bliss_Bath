describe('Smoke Test - Produit vers panier', () => {
  it('Ouvre un produit sélectionné et affiche le bouton Ajouter au panier', () => {
    cy.visit('http://localhost:4200/#/login')

    cy.get('input[formcontrolname="username"]').type('test2@test.fr')
    cy.get('input[formcontrolname="password"]').type('testtest')
    cy.contains('button', 'Se connecter').click()

    cy.url().should('include', '#/')

    // Cliquer sur le premier bouton "Consulter"
    cy.contains('Consulter', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Vérifier qu'on est bien sur une fiche produit
    cy.url().should('include', '/products/')

    // Vérifier la présence du bouton Ajouter au panier
    cy.contains('Ajouter au panier', { timeout: 10000 })
      .should('exist')
      .and('be.visible')

  })
})
