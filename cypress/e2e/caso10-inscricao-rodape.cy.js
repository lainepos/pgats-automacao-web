const cadastro = require("../modules/cadastro/cadastro");
const home = require("../modules/home/home");
const rodape = require("../modules/rodape/rodape");

describe("Caso 10 - Inscrição no rodapé", () => {
  let usuario;

  beforeEach(() => {
    usuario = cadastro.gerarUsuario();
    home.acessarHome();
    home.validarHomeVisivel();
  });

  it("informa um e-mail na inscrição do rodapé da home e vê a confirmação de inscrição", () => {
    rodape.validarTituloInscricao();
    rodape.inscreverEmail(usuario.email);
    rodape.validarInscricaoComSucesso();
  });
});
