const seletores = {
  linkLogin: 'a[href="/login"]',
  linkLogout: 'a[href="/logout"]',
  tituloLogin: ".login-form h2",
  email: '[data-qa="login-email"]',
  senha: '[data-qa="login-password"]',
  botaoLogin: '[data-qa="login-button"]',
  erroLogin: ".login-form p",
  usuarioLogado: "li:contains('Logged in as')",
};

function acessarLogin() {
  cy.get(seletores.linkLogin).click();
}

function fazerLogin(email, senha) {
  cy.get(seletores.email).type(email);
  cy.get(seletores.senha).type(senha, { log: false });
  cy.get(seletores.botaoLogin).click();
}

function fazerLogout() {
  cy.get(seletores.linkLogout).click();
}

function validarTelaLogin() {
  cy.get(seletores.tituloLogin).should("be.visible").and("contain.text", "Login to your account");
}

function validarPaginaLogin() {
  cy.url().should("include", "/login");
  validarTelaLogin();
}

function validarLogadoComo(nome) {
  cy.get(seletores.usuarioLogado).should("be.visible").and("contain.text", `Logged in as ${nome}`);
}

function validarErroLogin() {
  cy.url().should("include", "/login");
  cy.get(seletores.erroLogin).should("be.visible").and("contain.text", "Your email or password is incorrect!");
}

module.exports = {
  acessarLogin,
  fazerLogin,
  fazerLogout,
  validarTelaLogin,
  validarPaginaLogin,
  validarLogadoComo,
  validarErroLogin,
};
