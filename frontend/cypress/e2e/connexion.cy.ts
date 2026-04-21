describe('Tests fonctionnels E2E - Connexion', () => {
  it('E2E 1 - Connexion utilisateur', () => {
    cy.visit('http://localhost:4200')

    cy.contains('Connexion').click()

    cy.get('input').eq(0).type('test2@test.fr')
    cy.get('input').eq(1).type('testtest{enter}')

    cy.contains(/panier/i).should('be.visible')
  })
})