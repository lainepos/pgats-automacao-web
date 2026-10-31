const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");

describe("Caso 1 - Cadastro de usuário", () => {
  let usuario;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("cadastra um novo usuário completo e, ao apagar a conta, vê a confirmação de exclusão", () => {
    login.acessarLogin();
    cadastro.validarTelaSignup();
    cadastro.iniciarCadastro(usuario.nome, usuario.email);
    cadastro.validarTelaInfoConta();
    cadastro.preencherDadosConta(usuario);
    cadastro.validarContaCriada();
    cadastro.clicarContinuar();
    login.validarLogadoComo(usuario.nome);
    cadastro.excluirConta();
    cadastro.validarContaExcluida();
    cadastro.clicarContinuar();
  });
});
