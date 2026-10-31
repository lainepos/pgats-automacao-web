const seletores = {
  logo: "img[alt='Website for automation practice']",
  carrossel: "#slider-carousel",
};

function acessarHome() {
  cy.visit("/");
}

function validarHomeVisivel() {
  cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  cy.get(seletores.logo).should("be.visible");
  cy.get(seletores.carrossel).should("be.visible");
}

module.exports = {
  acessarHome,
  validarHomeVisivel,
};
