const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");
const produtos = require("../modules/produtos/produtos");
const carrinho = require("../modules/carrinho/carrinho");
const pagamento = require("../modules/pagamento/pagamento");

describe("Caso 16 - Pedido: login antes do checkout", () => {
  let usuario;
  let cartao;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    cy.fixture("cartao").then((dados) => {
      cartao = dados;
    });
    cadastro.cadastrarUsuario(usuario);
    login.fazerLogout();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("entra na conta, compra dois produtos, paga e vê o pedido confirmado antes de apagar a conta", () => {
    login.acessarLogin();
    login.fazerLogin(usuario.email, usuario.senha);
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
