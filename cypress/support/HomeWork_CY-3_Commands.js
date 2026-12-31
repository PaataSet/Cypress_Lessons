// -- This is a parent command --

Cypress.Commands.add("Signup", (name, email) => {
  cy.visit("https://automationexercise.com");
  cy.get("body").should("be.visible");
  cy.contains("a", "Signup / Login").click();
  cy.get(".shop-menu > .nav > :nth-child(4) > a").click();
  cy.contains("New User Signup!").should("be.visible");
  cy.get('[data-qa="signup-name"]').type(name);
  cy.get('[data-qa="signup-email"]').type(email);
});

Cypress.Commands.add("SigninRight", (email, password) => {
  cy.visit("https://automationexercise.com");
  cy.get(".shop-menu > .nav > :nth-child(4) > a").click();
  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password);
  cy.get('[data-qa="login-button"]').click();
});

Cypress.Commands.add("SigninWrong", (email, password) => {
  cy.visit("https://automationexercise.com");
  cy.get(".shop-menu > .nav > :nth-child(4) > a").click();
  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password);
  cy.get('[data-qa="login-button"]').click();
});
