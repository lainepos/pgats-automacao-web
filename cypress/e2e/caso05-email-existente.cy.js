const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");

describe("Caso 5 - Cadastro com e-mail existente", () => {
  const usuario = cadastro.gerarUsuario();

  beforeEach(() => {
    cadastro.cadastrarUsuario(usuario);
    login.fazerLogout();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  afterEach(() => {
    cadastro.limparConta(usuario);
  });

  it("tenta cadastrar com um e-mail já registrado e vê a mensagem de e-mail já existente", () => {
    login.acessarLogin();
    cadastro.validarTelaSignup();
    cadastro.iniciarCadastro(usuario.nome, usuario.email);
    cadastro.validarEmailJaExistente();
  });
});
