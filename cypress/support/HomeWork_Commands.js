// -- This is a parent command --
Cypress.Commands.add("login", (email, password) => {
  cy.visit("https://automationteststore.com");
  cy.get("#customer_menu_top > li > a").click();
  cy.get('[name="loginname"]').type("Paata");
  cy.get('[name="password"]').type("Paata2026");
  cy.get("#loginFrm > fieldset > .btn").click();
});

Cypress.Commands.add("login_for_Old_Pass", (email, password) => {
  cy.visit("https://automationteststore.com");
  cy.get("#customer_menu_top > li > a").click();
  cy.get('[name="loginname"]').type("Paata");
  cy.get('[name="password"]').type("Paata12345");
  cy.get("#loginFrm > fieldset > .btn").click();
});
