/// <reference types="cypress"/> /

describe('check login functionality', () => {
    it('validate that the user can login to the system  ', () => {
         cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/") 

         cy.get( "[name=username]").type("Admin")
         cy.get("[type=password]").type("admin123")
         cy.get(".orangehrm-login-button").click()
         cy.get("[title='Assign Leave']").first().click()  //اذا كان قيمة ال title من كلمتين بحط single quote//
         cy.get("[placeholder='Type for hints...']")
         cy.get(".oxd-autocomplete-text-input input").type("Leena")
         cy.get(".oxd-topbar-body-nav-tab-item").first().click() // مكرر بأكثر من مكان بستخدم الأول وبحط .first//
         cy.get(".orangehrm-copyright a").click() 
         cy.get("[title=Help]").click()
         cy.get(".oxd-main-menu li:nth-child(4) a").click() 



    });
 
    
}); 