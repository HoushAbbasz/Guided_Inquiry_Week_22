# LRNR

This project includes both **unit tests** and **end-to-end (E2E) tests** to ensure reliability and correct functionality.

This Guided Inquiry contains **4 unit tests** and **4 E2E tests**.

---

# Unit Tests for Home Page

### Test 1: Hero Section Rendering
Verifies that the Home page hero section renders correctly and displays the expected static text.

### Test 2: Topic Bubble Rendering
Ensures that the topic bubbles displayed on the Home page render correctly and contain the expected topic labels.  

### Test 3: GET STARTED Button Navigation
Checks that the **GET STARTED** button appears on the Home page and correctly links to the `/login` route.

### Test 4: Feature Cards Rendering
Verifies that the three feature description cards render correctly with the headings. These headings must also include the `card-accent` styling class.

---

# E2E Tests for Logging In and Logging Out flow


### Test 1: Navigate to Login Page
Confirms that clicking the **GET STARTED** button on the Home page successfully navigates the user to the `/login` page.

### Test 2: Successful Login
Verifies that a user can successfully log in with valid credentials and is redirected to the `/account` page.

### Test 3: Logout Flow
Ensures that a logged-in user can click the **Logout** button and be redirected back to either the login page or home page.

### Test 4: Invalid Login Handling
Confirms that entering incorrect login credentials keeps the user on the `/login` page and displays an error message.
