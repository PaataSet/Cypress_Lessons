//    1. მომხმარებლის დეტალებს შეცვლა -   Edit account details
//    2. + შეამოწმეთ რომ შენახვის შემდეგ ცვლილებები აისახა.
//    3. არსებული მისამართის შეცვლა ან ახალი მისამართის დამატება
//    4. პაროლის შეცვლა

// NOTE: login ფუნქციონალისთვის აუცილებლად შექმენით  custom command რომელსაც შემდეგ ტესტებში გამოიყენებთ

// პ.ს. გამარტივებისთვის შეგიძლიათ ჯერ კომენტარებად ჩამოწეროთ ტესტ ქეისები/სტეპები თუ რა ექშენები უნდა განახორციელოთ და რა შედეგებს ელოდეთ.

//    1. მომხმარებლის დეტალებს შეცვლა -   Edit account details

describe("template spec", () => {
  it("Add Phone Number", () => {
    cy.login("Paata", "Paata2026");
    cy.get(".side_account_list > :nth-child(3) > a").click();
    cy.get('[name="telephone"]').clear().type(577053887);
    cy.get(".col-md-12 > .btn-orange").click();
  });

  //    2. + შეამოწმეთ რომ შენახვის შემდეგ ცვლილებები აისახა.

  it("Check Phone Number", () => {
    cy.login("Paata", "Paata2026");
    cy.get(".side_account_list > :nth-child(3) > a").click();
    cy.get('[name="telephone"]').should("have.value", "577053887");
    cy.get(".col-md-12 > .btn-orange").click();
  });

  //    3. არსებული მისამართის შეცვლა ან ახალი მისამართის დამატება

  it("Add New Address", () => {
    cy.login("Paata", "Paata2026");
    cy.get(".side_account_list > :nth-child(5) > a").click();
    cy.get(".col-md-12 > .btn-orange").click();
    cy.get('[name="firstname"]').type("პაატა");
    cy.get('[name="lastname"]').type("სეთურიძე");
    cy.get('[name="address_1"]').type("ვარკეთილი");
    cy.get('[name="city"]').type("თბილისი");
    cy.get('[name="country_id"]').select("80");
    cy.get('[name="zone_id"]').select("1244");
    cy.get('[name="postcode"]').type("0163");
    cy.get(".col-md-12 > .btn-orange").click();
  });

  //    4. პაროლის შეცვლა

  it("Change Password", () => {
    cy.login("Paata", "Paata2026");
    cy.get(".side_account_list > :nth-child(4) > a").click();
    cy.get('[name="current_password"]').type("Paata2026");
    cy.get('[name="password"]').type("Paata12345");
    cy.get('[name="confirm"]').type("Paata12345");
    cy.get(".col-md-12 > .btn-orange").click();
  });

  //    კოდი დაწერილია საწყისი პაროლის დასაბრუნებლად

  it("Return Old Password", () => {
    cy.visit("https://automationteststore.com");
    cy.login_for_Old_Pass("Paata", "Paata12345");
    cy.get(".side_account_list > :nth-child(4) > a").click();
    cy.get('[name="current_password"]').type("Paata12345");
    cy.get('[name="password"]').type("Paata2026");
    cy.get('[name="confirm"]').type("Paata2026");
    cy.get(".col-md-12 > .btn-orange").click();
  });
});
