/// <reference types="cypress"/> /

describe('Selectors', () => {
    it('cypress command', () => {

        cy.visit("/")  
        cy.get( "[name=username]").type("Admin")
        cy.get("[type=password]").type("admin123")
        cy.get(".orangehrm-login-button").click()
       // cy.visit("/pim/viewEmployeeList")

        //cy.contains("Add")   هيجيب ال add الاولى الي في الصفحة 
        //cy.get("a","Add") هاد نفس الي فوق

        //cy.contains("button","Add")  // لانه زر حطيت button 
        //cy.contains("Search").click()
        //cy.get(".orangehrm-quick-launch-card").first().next()
         //cy.get(".orangehrm-quick-launch-card").last()
          //cy.get(".orangehrm-quick-launch-card").eq(3).prev()

          cy.get("div").filter(".orangehrm-quick-launch-card")
           cy.get("div").not(".orangehrm-quick-launch-card") //كل ال divs  ما عدا تعون هاد 
           cy.get(".orangehrm-quick-launch-card").first().find("button")
           cy.contains( "a","OrangeHRM").parent()
           



   
    });
    
});