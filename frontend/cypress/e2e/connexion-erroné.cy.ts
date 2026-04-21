it('Connexion refusée avec un mot de passe erroné', () => {
  cy.visit('http://localhost:4200/#/login')
  cy.get('input[formcontrolname="username"]').type('test2@test.fr')
  cy.get('input[formcontrolname="password"]').type('12345')
  cy.contains('button', 'Se connecter').click()
  cy.url().should('include', '#/login')
})
