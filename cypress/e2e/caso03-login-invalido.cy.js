const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");

describe("Caso 3 - Login inválido", () => {
  let usuario;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("tenta entrar com e-mail e senha incorretos e vê a mensagem de credenciais inválidas", () => {
    login.acessarLogin();
    login.validarTelaLogin();
    login.fazerLogin(usuario.email, usuario.senha);
    login.validarErroLogin();
  });
});
