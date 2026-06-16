import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const Dado = Given;
const Quando = When;
const Entao = Then;

Dado("que o usuario acesse o sistema", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.wait(1000);
});

Quando("preecha o campo usuario", () => {
    cy.get('[data-test="username"]').type('standard_user');
});

Quando("preecha o campo senha", () => {
    cy.get('[data-test="password"]').type('secret_sauce');
});

Quando("preecha o campo senha incorreta", () => {
    cy.get('[data-test="password"]').type('secret_erros');
});

Quando("o usuario acionar o botão Entrar", () => {
    cy.get('[data-test="login-button"]').click();
});

Entao("o usuario entará na página inicial do sistema", () => {
  cy.contains("Products");
});

Entao("exibirá uma mensagem de erro", () => {
    cy.contains("Epic sadface: Username and password do not match any user in this service").should('be.visible');
});
