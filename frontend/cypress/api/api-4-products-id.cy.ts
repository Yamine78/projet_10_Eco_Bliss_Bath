describe('Test API 4 - GET /products/4', () => {
  it('doit retourner la fiche du produit avec l ID 4', () => {
    cy.request('GET', 'http://localhost:8081/products/4').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.exist
      cy.log(JSON.stringify(response.body))
    })
  })
})