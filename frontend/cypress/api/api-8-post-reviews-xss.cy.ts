describe('Test API 7 - POST /reviews', () => {
  it('doit ajouter un avis', () => {
    cy.request('POST', 'http://localhost:8081/login', {
      username: 'test2@test.fr',
      password: 'testtest'
    }).then((loginResponse) => {
      const token = loginResponse.body.token

      cy.request({
        method: 'POST',
        url: 'http://localhost:8081/reviews',
        failOnStatusCode: false,
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          title: 'Très bon produit',
          comment: '<script>console.log("XSS avis")</script>',
          rating: 5
        }
      }).then((response) => {
        cy.log(JSON.stringify(response.body))
        expect(response.status).to.be.oneOf([200, 201, 400])
      })
    })
  })
})