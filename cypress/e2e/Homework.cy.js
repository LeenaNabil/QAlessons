/// <reference types="cypress"/> /

describe('tset case1', () => {
    it('', () => {
        cy.visit('https://demo.productionready.io/#/register')

       cy.get(".navbar-brand")
       cy.get(".nav-link")
       cy.get(".nav-link")
       cy.get(".text-xs-center")
       cy.get('a[ui-sref="app.login"]') 
       cy.get("[placeholder=Username]")
        cy.get("[placeholder=Email]")
        cy.get("[placeholder=Password]")
        cy.get("[type=Submit]").click()
        cy.get(".logo-font")
        cy.get(".attribution")
    });
    
});