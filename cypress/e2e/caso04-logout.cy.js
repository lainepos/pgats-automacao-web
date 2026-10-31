const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");

describe("Caso 4 - Logout", () => {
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

  it("entra na conta, sai e volta para a página de login", () => {
    login.acessarLogin();
    login.validarTelaLogin();
    login.fazerLogin(usuario.email, usuario.senha);
    login.validarLogadoComo(usuario.nome);
    login.fazerLogout();
    login.validarPaginaLogin();
  });
});
