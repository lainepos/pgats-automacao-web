const home = require("../modules/home/home");
const produtos = require("../modules/produtos/produtos");

describe("Caso 9 - Busca de produto", () => {
  beforeEach(() => {
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("busca um produto pelo nome e vê o produto nos resultados", () => {
    produtos.acessarProdutos();
    produtos.validarPaginaTodosProdutos();
    produtos.buscarProduto("Blue Top");
    produtos.validarResultadoDaBusca("Blue Top");
  });
});
