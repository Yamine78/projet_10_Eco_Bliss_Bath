describe('Test API 1 - Login', () => {
  it('doit connecter un utilisateur connu et récupérer un token', () => {
    cy.request({
      method: 'POST',
      url: 'http://localhost:8081/login',
      body: {
        username: 'test2@test.fr',
        password: 'testtest'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)

      const token = response.body.token
      expect(token).to.exist
    })
  })

  it('doit refuser un utilisateur inconnu', () => {
    cy.request({
      method: 'POST',
      url: 'http://localhost:8081/login',
      body: {
        username: 'inconnu@test.fr',
        password: 'mauvaismdp'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401)
    })
  })
})
