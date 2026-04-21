describe('Test API 3 - GET /orders', () => {
  it('doit retourner la liste des produits du panier', () => {
    cy.request('POST', 'http://localhost:8081/login', {
      username: 'test2@test.fr',
      password: 'testtest'
    }).then((loginResponse) => {
      const token = loginResponse.body.token

      cy.request({
        method: 'GET',
        url: 'http://localhost:8081/orders',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).then((response) => {
        cy.log(JSON.stringify(response.body))
        expect(response.status).to.eq(200)
        expect(response.body).to.exist
      })
    })
  })
})
