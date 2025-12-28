/// <reference types="cypress"/> /

describe('test case1', () => {
    
    it('', () => { 
        cy.visit("https://www.telerik.com/support/demos")
        cy.get(".u-s-mb0")
        //cy.get("[aria-label=Reporting]").click()
        cy.contains("Reporting & Docs")
        cy.get("#web")
        cy.get(".TK-Footer-Link").eq(7)
        cy.get(".TK-Footer-List-Social").first().find("a")

        
    });
});