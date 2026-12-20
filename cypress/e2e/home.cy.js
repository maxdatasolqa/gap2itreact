describe('GAP2IT homepage', () => {
  it('displays the hero heading', () => {
    cy.visit('/');
    cy.get('#hero-heading').should('contain.text', 'The jobs exist.');
  });
});
