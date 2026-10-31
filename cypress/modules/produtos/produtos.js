const seletores = {
  linkProdutos: 'a[href="/products"]',
  tituloProdutos: ".features_items h2.title",
  listaProdutos: ".features_items .product-image-wrapper",
  linkVerProduto: 'a[href^="/product_details"]',
  detalheNome: ".product-information h2",
  detalheCategoria: ".product-information p:contains('Category')",
  detalhePreco: ".product-information span span",
  detalheDisponibilidade: ".product-information p:contains('Availability')",
  detalheCondicao: ".product-information p:contains('Condition')",
  detalheMarca: ".product-information p:contains('Brand')",
  campoBusca: "#search_product",
  botaoBusca: "#submit_search",
  nomeProdutoNaLista: ".features_items .productinfo p",
};

function acessarProdutos() {
  cy.get(seletores.linkProdutos).click();
}

function abrirPrimeiroProduto() {
  cy.get(seletores.linkVerProduto).first().click();
}

function buscarProduto(termo) {
  cy.get(seletores.campoBusca).type(termo);
  cy.get(seletores.botaoBusca).click();
}

function validarPaginaTodosProdutos() {
  cy.url().should("include", "/products");
  cy.get(seletores.tituloProdutos).should("contain.text", "All Products");
}

function validarListaDeProdutos() {
  cy.get(seletores.listaProdutos).should("have.length.greaterThan", 0);
}

function validarDetalhesDoProduto() {
  cy.url().should("include", "/product_details");
  cy.get(seletores.detalheNome).should("be.visible");
  cy.get(seletores.detalheCategoria).should("be.visible");
  cy.get(seletores.detalhePreco).should("be.visible");
  cy.get(seletores.detalheDisponibilidade).should("be.visible");
  cy.get(seletores.detalheCondicao).should("be.visible");
  cy.get(seletores.detalheMarca).should("be.visible");
}

function validarResultadoDaBusca(termo) {
  cy.get(seletores.tituloProdutos).should("contain.text", "Searched Products");
  cy.get(seletores.nomeProdutoNaLista).should("have.length.greaterThan", 0);
  cy.get(seletores.nomeProdutoNaLista).should("contain.text", termo);
}

module.exports = {
  acessarProdutos,
  abrirPrimeiroProduto,
  buscarProduto,
  validarPaginaTodosProdutos,
  validarListaDeProdutos,
  validarDetalhesDoProduto,
  validarResultadoDaBusca,
};
