/// <reference types="cypress"/> /

describe('test case1', () => {
    it("" , () => {
      cy.visit('https://www.google.com/');

    });
    it('test case 2', () => {
      cy.visit("/auth/login")
    });
});


