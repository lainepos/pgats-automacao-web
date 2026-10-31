const seletores = {
  botaoAdicionar: (id) => `.features_items .productinfo a.add-to-cart[data-product-id="${id}"]`,
  modalCarrinho: "#cartModal",
  botaoContinuarComprando: "#cartModal .close-modal",
  linkCarrinho: 'header a[href="/view_cart"]',
  linhasCarrinho: "#cart_info_table tbody tr",
  botaoCheckout: ".check_out",
  enderecoEntrega: "#address_delivery",
  enderecoCobranca: "#address_invoice",
  resumoPedido: "#cart_info",
  comentario: 'textarea[name="message"]',
  botaoFazerPedido: 'a[href="/payment"]',
};

function adicionarProdutoAoCarrinho(id) {
  cy.intercept("GET", "**/add_to_cart/*").as("adicionarAoCarrinho");
  cy.get(seletores.botaoAdicionar(id)).click();
  cy.wait("@adicionarAoCarrinho");
}

// O modal nem sempre abre no navegador interativo; fecha só se estiver aberto.
function continuarComprando() {
  // O modal abre logo após a resposta; sem esta pausa ele pode aparecer depois da checagem e cobrir o próximo clique.
  cy.wait(1000);
  cy.get("body").then(($body) => {
    if ($body.find(`${seletores.modalCarrinho}:visible`).length) {
      cy.get(seletores.botaoContinuarComprando).click();
    }
  });
  cy.get(seletores.modalCarrinho, { timeout: 10000 }).should("not.be.visible");
}

function abrirCarrinho() {
  cy.get(seletores.linkCarrinho).click();
}

function prosseguirParaCheckout() {
  cy.get(seletores.botaoCheckout).click();
}

function comentarEFazerPedido(texto) {
  cy.get(seletores.comentario).type(texto);
  cy.get(seletores.botaoFazerPedido).click();
}

// Da lista de produtos até o clique em Place Order, conferindo carrinho e endereço.
function comprarProdutos(ids, usuario, comentario) {
  ids.forEach((id) => {
    adicionarProdutoAoCarrinho(id);
    continuarComprando();
  });
  abrirCarrinho();
  validarProdutosNoCarrinho(ids.length);
  prosseguirParaCheckout();
  validarEnderecoEResumo(usuario);
  comentarEFazerPedido(comentario);
}

function validarProdutosNoCarrinho(quantidade) {
  cy.url().should("include", "/view_cart");
  cy.get(seletores.linhasCarrinho).should("have.length", quantidade);
}

function validarEnderecoEResumo(usuario) {
  cy.url().should("include", "/checkout");
  cy.get(seletores.enderecoEntrega).should("contain.text", usuario.endereco).and("contain.text", usuario.cidade);
  cy.get(seletores.enderecoCobranca).should("contain.text", usuario.endereco);
  cy.get(seletores.resumoPedido).should("be.visible");
}

module.exports = {
  adicionarProdutoAoCarrinho,
  continuarComprando,
  abrirCarrinho,
  prosseguirParaCheckout,
  comentarEFazerPedido,
  comprarProdutos,
  validarProdutosNoCarrinho,
  validarEnderecoEResumo,
};
