describe('Test API 6 - PUT /orders/add', () => {
  it('doit refuser l ajout d un produit en rupture de stock', () => {
    cy.request('POST', 'http://localhost:8081/login', {
      username: 'test2@test.fr',
      password: 'testtest'
    }).then((loginResponse) => {
      const token = loginResponse.body.token

      cy.request({
        method: 'PUT',
        url: 'http://localhost:8081/orders/add',
        failOnStatusCode: false,
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          product: 3,
          quantity: 1
        }
      }).then((response) => {
        expect(response.status).to.not.eq(200)
        cy.log(JSON.stringify(response.body))
      })
    })
  })
})