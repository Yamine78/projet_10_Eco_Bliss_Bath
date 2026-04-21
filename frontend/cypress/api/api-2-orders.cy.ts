describe('Tests API - accès au panier sans être connecté', () => {
  it('doit renvoyer 401 sur GET /orders sans token', () => {
    cy.request({
      method: 'GET',
      url: 'http://localhost:8081/orders',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401)
    })
  })
})