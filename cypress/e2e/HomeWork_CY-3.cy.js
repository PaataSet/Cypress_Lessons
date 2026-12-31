// Test Case 1: Register User
//     1. Launch browser
//     2. Navigate to url 'http://automationexercise.com'
//     3. Verify that home page is visible successfully
//     4. Click on 'Signup / Login' button
//     5. Verify 'New User Signup!' is visible
//     6. Enter name and email address
//     7. Click 'Signup' button
//     8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
//     9. Fill details: Title, Name, Email, Password, Date of birth
//     10. Select checkbox 'Sign up for our newsletter!'
//     11. Select checkbox 'Receive special offers from our partners!'
//     12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
//     13. Click 'Create Account button'
//     14. Verify that 'ACCOUNT CREATED!' is visible
//     15. Click 'Continue' button
//     16. Verify that 'Logged in as username' is visible

import userData from "../fixtures/User.json";

// Test Case 1: Register User
describe("template spec", () => {
  //  Test Case 1: Register User

  it("Register User", () => {
    //     1. Launch browser
    //     2. Navigate to url 'http://automationexercise.com'
    //     3. Verify that home page is visible successfully
    //     4. Click on 'Signup / Login' button
    //     5. Verify 'New User Signup!' is visible
    //     6. Enter name and email address
    cy.Signup(
      userData.CorrectCredentials.name,
      userData.CorrectCredentials.email,
    );

    //     7. Click 'Signup' button
    cy.get('[data-qa="signup-button"]').click();

    //     8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
    cy.contains("Enter Account Information").should("be.visible");

    //     9. Fill details: Title, Name, Email, Password, Date of birth
    cy.get('[data-qa="password"]').type(userData.CorrectCredentials.password);
    cy.get('[data-qa="days"]').select("24");
    cy.get('[data-qa="months"]').select("7");
    cy.get('[data-qa="years"]').select("1985");

    //     10. Select checkbox 'Sign up for our newsletter!'
    cy.get('[name="newsletter"]').check();

    //     11. Select checkbox 'Receive special offers from our partners!'
    cy.get('[name="optin"]').check();

    //     12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
    cy.get('[data-qa="first_name"]').type("Paata");
    cy.get('[data-qa="last_name"]').type("Set");
    cy.get('[data-qa="company"]').type("SETCO");
    cy.get('[data-qa="address"]').type("Cliford Road");
    cy.get('[data-qa="address2"]').type("inex IG");
    cy.get('[data-qa="country"]').select("United States");
    cy.get('[data-qa="state"]').type("Delaware");
    cy.get('[data-qa="city"]').type("Wilmington");
    cy.get('[data-qa="zipcode"]').type("19802");
    cy.get('[data-qa="mobile_number"]').type("577XXXX87");

    //     13. Click 'Create Account button'
    cy.get('[data-qa="create-account"]').click();

    //     14. Verify that 'ACCOUNT CREATED!' is visible
    cy.contains("Account Created!").should("be.visible");

    //     15. Click 'Continue' button
    cy.get('[data-qa="continue-button"]').click();

    //     16. Verify that 'Logged in as username' is visible
    cy.contains("Logged in as Paata").should("be.visible");
  });

  //  Test Case 2: Login User with correct email and password

  it("SignIn User RightCred", () => {
    //     1. Launch browser
    cy.SigninRight(
      userData.CorrectCredentials.email,
      userData.CorrectCredentials.password,
    );
  });

  it("SignIn User WrongCred", () => {
    //     1. Launch browser
    cy.SigninWrong(
      userData.inCorrectCredentials.email,
      userData.inCorrectCredentials.password,
    );
  });
});
