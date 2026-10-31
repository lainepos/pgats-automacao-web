const home = require("../modules/home/home");
const produtos = require("../modules/produtos/produtos");

describe("Caso 8 - Todos os produtos e detalhe", () => {
  beforeEach(() => {
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("abre a lista de produtos, entra no primeiro e vê nome, categoria, preço, disponibilidade, condição e marca", () => {
    produtos.acessarProdutos();
    produtos.validarPaginaTodosProdutos();
    produtos.validarListaDeProdutos();
    produtos.abrirPrimeiroProduto();
    produtos.validarDetalhesDoProduto();
  });
});
