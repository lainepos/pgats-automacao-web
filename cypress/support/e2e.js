import "./commands";
import "cypress-mochawesome-reporter/register";

// Anúncios do site (ex.: #google_vignette) cobrem a página e interceptam cliques.
beforeEach(() => {
  cy.intercept(
    { url: /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google\./ },
    { statusCode: 204, body: "" }
  );
});
