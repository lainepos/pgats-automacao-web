const seletores = {
  nomeNoCartao: '[data-qa="name-on-card"]',
  numeroCartao: '[data-qa="card-number"]',
  cvc: '[data-qa="cvc"]',
  mesValidade: '[data-qa="expiry-month"]',
  anoValidade: '[data-qa="expiry-year"]',
  botaoPagar: '[data-qa="pay-button"]',
  pedidoConfirmado: '[data-qa="order-placed"]',
};

function preencherPagamentoEConfirmar(cartao) {
  cy.get(seletores.nomeNoCartao).type(cartao.nome);
  cy.get(seletores.numeroCartao).type(cartao.numero);
  cy.get(seletores.cvc).type(cartao.cvc);
  cy.get(seletores.mesValidade).type(cartao.mes);
  cy.get(seletores.anoValidade).type(cartao.ano);
  cy.get(seletores.botaoPagar).click();
}

function validarPedidoConfirmado() {
  cy.get(seletores.pedidoConfirmado).should("contain.text", "Order Placed!");
  cy.contains("Congratulations! Your order has been confirmed!").should("be.visible");
}

module.exports = {
  preencherPagamentoEConfirmar,
  validarPedidoConfirmado,
};
