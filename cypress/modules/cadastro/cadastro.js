const home = require("../home/home");
const login = require("../login/login");

const seletores = {
  nomeSignup: '[data-qa="signup-name"]',
  emailSignup: '[data-qa="signup-email"]',
  botaoSignup: '[data-qa="signup-button"]',
  tituloSignup: ".signup-form h2",
  erroSignup: ".signup-form p",
  tituloInfoConta: ".login-form h2 b",
  generoMasculino: "#id_gender1",
  senha: '[data-qa="password"]',
  dia: '[data-qa="days"]',
  mes: '[data-qa="months"]',
  ano: '[data-qa="years"]',
  newsletter: "#newsletter",
  ofertas: "#optin",
  primeiroNome: '[data-qa="first_name"]',
  sobrenome: '[data-qa="last_name"]',
  empresa: '[data-qa="company"]',
  endereco: '[data-qa="address"]',
  endereco2: '[data-qa="address2"]',
  pais: '[data-qa="country"]',
  estado: '[data-qa="state"]',
  cidade: '[data-qa="city"]',
  cep: '[data-qa="zipcode"]',
  celular: '[data-qa="mobile_number"]',
  botaoCriarConta: '[data-qa="create-account"]',
  contaCriada: '[data-qa="account-created"]',
  botaoContinuar: '[data-qa="continue-button"]',
  linkExcluirConta: 'a[href="/delete_account"]',
  contaExcluida: '[data-qa="account-deleted"]',
};

// E-mail muda a cada execução para não colidir com contas anteriores.
function gerarUsuario() {
  const sufixo = `${Date.now()}${Cypress._.random(100, 999)}`;
  return {
    nome: "Usuario QA",
    email: `qa_${sufixo}@teste.com`,
    senha: "Senha@123",
    primeiroNome: "Usuario",
    sobrenome: "QA",
    empresa: "PGATS",
    endereco: "Rua das Flores, 100",
    endereco2: "Apto 12",
    pais: "Canada",
    estado: "Ontario",
    cidade: "Toronto",
    cep: "M5V2T6",
    celular: "11999999999",
  };
}

function iniciarCadastro(nome, email) {
  cy.get(seletores.nomeSignup).type(nome);
  cy.get(seletores.emailSignup).type(email);
  cy.get(seletores.botaoSignup).click();
}

function preencherDadosConta(usuario) {
  cy.get(seletores.generoMasculino).check();
  cy.get(seletores.senha).type(usuario.senha, { log: false });
  cy.get(seletores.dia).select("10");
  cy.get(seletores.mes).select("May");
  cy.get(seletores.ano).select("1990");
  cy.get(seletores.newsletter).check();
  cy.get(seletores.ofertas).check();
  cy.get(seletores.primeiroNome).type(usuario.primeiroNome);
  cy.get(seletores.sobrenome).type(usuario.sobrenome);
  cy.get(seletores.empresa).type(usuario.empresa);
  cy.get(seletores.endereco).type(usuario.endereco);
  cy.get(seletores.endereco2).type(usuario.endereco2);
  cy.get(seletores.pais).select(usuario.pais);
  cy.get(seletores.estado).type(usuario.estado);
  cy.get(seletores.cidade).type(usuario.cidade);
  cy.get(seletores.cep).type(usuario.cep);
  cy.get(seletores.celular).type(usuario.celular);
  cy.get(seletores.botaoCriarConta).click();
}

function clicarContinuar() {
  cy.get(seletores.botaoContinuar).click();
}

function excluirConta() {
  cy.get(seletores.linkExcluirConta).click();
}

function validarTelaSignup() {
  cy.get(seletores.tituloSignup).should("be.visible").and("contain.text", "New User Signup!");
}

function validarTelaInfoConta() {
  cy.get(seletores.tituloInfoConta).should("be.visible").and("contain.text", "Enter Account Information");
}

function validarContaCriada() {
  cy.get(seletores.contaCriada).should("be.visible").and("contain.text", "Account Created!");
}

function validarContaExcluida() {
  cy.get(seletores.contaExcluida).should("be.visible").and("contain.text", "Account Deleted!");
}

function validarEmailJaExistente() {
  cy.get(seletores.erroSignup).should("be.visible").and("contain.text", "Email Address already exist!");
}

// Cadastro completo pela interface, deixando o usuário logado na home.
function cadastrarUsuario(usuario) {
  home.acessarHome();
  home.validarHomeVisivel();
  login.acessarLogin();
  validarTelaSignup();
  iniciarCadastro(usuario.nome, usuario.email);
  validarTelaInfoConta();
  preencherDadosConta(usuario);
  validarContaCriada();
  clicarContinuar();
}

// Remove a conta criada pelo próprio caso, entrando nela de novo pela interface.
function limparConta(usuario) {
  home.acessarHome();
  login.acessarLogin();
  login.fazerLogin(usuario.email, usuario.senha);
  excluirConta();
  validarContaExcluida();
}

module.exports = {
  gerarUsuario,
  limparConta,
  iniciarCadastro,
  preencherDadosConta,
  clicarContinuar,
  excluirConta,
  cadastrarUsuario,
  validarTelaSignup,
  validarTelaInfoConta,
  validarContaCriada,
  validarContaExcluida,
  validarEmailJaExistente,
};
