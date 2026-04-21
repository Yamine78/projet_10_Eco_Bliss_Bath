describe('Smoke Test - Connexion', () => {
  it('Vérifie la présence des champs et du bouton de connexion', () => {
    cy.visit('http://localhost:4200/#/login')

    cy.get('input[formcontrolname="username"]')
      .should('exist')
      .and('be.visible')

    cy.get('input[formcontrolname="password"]')
      .should('exist')
      .and('be.visible')

    cy.contains('button', 'Se connecter')
      .should('exist')
      .and('be.visible')
      .and('not.be.disabled')


  })
})
