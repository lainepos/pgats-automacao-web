const cadastro = require("../modules/cadastro/cadastro");
const login = require("../modules/login/login");
const produtos = require("../modules/produtos/produtos");
const carrinho = require("../modules/carrinho/carrinho");
const pagamento = require("../modules/pagamento/pagamento");

describe("Caso 15 - Pedido: cadastro antes do checkout", () => {
  let usuario;
  let cartao;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    cy.fixture("cartao").then((dados) => {
      cartao = dados;
    });
  });

  it("cadastra o usuário, compra dois produtos, paga e vê o pedido confirmado antes de apagar a conta", () => {
    cadastro.cadastrarUsuario(usuario);
    login.validarLogadoComo(usuario.nome);

    produtos.acessarProdutos();
    carrinho.comprarProdutos([1, 2], usuario, "Entregar em horário comercial");
    pagamento.preencherPagamentoEConfirmar(cartao);
    pagamento.validarPedidoConfirmado();

    cadastro.excluirConta();
    cadastro.validarContaExcluida();
    cadastro.clicarContinuar();
  });
});
