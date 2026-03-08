describe("Home & Login Flow", () => {

  // Test 1: GET STARTED button navigates to /login
  // ─────────────────────────────────────────────
  it("navigates to the login page when GET STARTED is clicked", () => {
    cy.visit("http://localhost:5173");
    cy.contains("GET STARTED").click();
    cy.url().should("include", "/login");
  });

  // Test 2: Successfully log in with valid credentials
  // ─────────────────────────────────────────────
  it("logs in successfully with valid credentials", () => {
    cy.visit("http://localhost:5173/login");
    // enters a correct username/password combination to redirect to account page
    cy.contains("label", "Username").siblings("input").type("housh");
    cy.contains("label", "Password").siblings("input").type("123");
    cy.get('button[type="submit"]').click();
    cy.url().should("include", "/account");
  });

  // Test 3: Log out after logging in
  // ─────────────────────────────────────────────
  it("logs out successfully after logging in", () => {
    cy.visit("http://localhost:5173/login");
    cy.contains("label", "Username").siblings("input").type("housh");
    cy.contains("label", "Password").siblings("input").type("123");
    cy.get('button[type="submit"]').click();
    cy.url().should("include", "/account");

    // checks to see if user can logout once they log in
    cy.contains("Logout").click();
    cy.url().should("satisfy", (url) => url.includes("/login") || url === "http://localhost:5173/");
  });

  // Test 4: Show error message with invalid credentials
  // ─────────────────────────────────────────────
  it("displays an error message with invalid credentials", () => {
    cy.visit("http://localhost:5173/login");
    cy.contains("label", "Username").siblings("input").type("notAUsername");
    cy.contains("label", "Password").siblings("input").type("notAPassword");
    cy.get('button[type="submit"]').click();

    // prints out error message if user/password is wrong
    cy.url().should("include", "/login");
    cy.get("p").should("be.visible");
  });

});
