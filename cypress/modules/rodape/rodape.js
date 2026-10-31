const seletores = {
  tituloInscricao: ".footer-widget h2",
  campoEmail: "#susbscribe_email",
  botaoInscrever: "#subscribe",
  mensagemSucesso: "#success-subscribe",
};

function inscreverEmail(email) {
  cy.get(seletores.tituloInscricao).scrollIntoView();
  cy.get(seletores.campoEmail).type(email);
  cy.get(seletores.botaoInscrever).click();
}

function validarTituloInscricao() {
  cy.get(seletores.tituloInscricao).scrollIntoView().should("contain.text", "Subscription");
}

function validarInscricaoComSucesso() {
  cy.get(seletores.mensagemSucesso).should("be.visible").and("contain.text", "You have been successfully subscribed!");
}

module.exports = {
  inscreverEmail,
  validarTituloInscricao,
  validarInscricaoComSucesso,
};
