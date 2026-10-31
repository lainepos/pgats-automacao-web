const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const login = require("../modules/login/login");

describe("Caso 2 - Login válido", () => {
  let usuario;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    cadastro.cadastrarUsuario(usuario);
    login.fazerLogout();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("entra com e-mail e senha corretos, vê o nome do usuário logado e apaga a conta", () => {
    login.acessarLogin();
    login.validarTelaLogin();
    login.fazerLogin(usuario.email, usuario.senha);
    login.validarLogadoComo(usuario.nome);
    cadastro.excluirConta();
    cadastro.validarContaExcluida();
  });
});
