describe('Test API 5 - PUT /orders/add', () => {
  it('doit ajouter un produit disponible au panier', () => {
    cy.request('POST', 'http://localhost:8081/login', {
      username: 'test2@test.fr',
      password: 'testtest'
    }).then((loginResponse) => {
      const token = loginResponse.body.token

      cy.request({
        method: 'PUT',
        url: 'http://localhost:8081/orders/add',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          product: 4,
          quantity: 1
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.exist
        cy.log(JSON.stringify(response.body))
      })
    })
  })
})