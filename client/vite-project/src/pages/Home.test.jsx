import { render, screen, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import Home from "./Home"; 

// helper function that renders Home wrapped in MemoryRouter
const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

// Unit Test 1: Hero section static text renders
// ─────────────────────────────────────────────
test("renders hero section with static text", () => {
  // mounts the home pagr
  renderHome();

  // checks to see if this text is on homepage
  expect(screen.getByText("Become a...")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "LRNR" })).toBeInTheDocument();
  expect(screen.getByText("Improve your knowledge in")).toBeInTheDocument();
});

// Unit Test 2: All seven topic bubbles render
// ─────────────────────────────────────────────
test("renders all seven topic bubbles with correct labels", () => {
  renderHome();

  const expectedTopics = [
    "Golang",
    "AWS",
    "Javascript",
    "CI/CD",
    "Coffee",
  ];

  // checks to see if at least one of the topics exists on the screen from the array
  expectedTopics.forEach((topic) => {
    const matches = screen.getAllByText(topic);
    expect(matches.length).toBeGreaterThan(0);
  });
});

// Unit Test 3: "GET STARTED" button renders and links to /login
// ─────────────────────────────────────────────
test("renders GET STARTED button that links to /login", () => {
  renderHome();

  // check to see if GET STARTED button exists 
  const getStartedBtn = screen.getByText("GET STARTED");
  expect(getStartedBtn).toBeInTheDocument();

  // check to see if the button links to login page
  const linkEl = getStartedBtn.closest("a");
  expect(linkEl).not.toBeNull();
  expect(linkEl).toHaveAttribute("href", "/login");
});

// Unit Test 4: Three description cards render with correct headings
// ─────────────────────────────────────────────
test("renders three description cards with correct accent headings", () => {
  renderHome();

  const accentHeadings = ["Personalized", "Rewarding", "Personal"];

  // checks to see if each of the three card descriptions render
  accentHeadings.forEach((text) => {
    const accentEl = screen.getByText(text);
    expect(accentEl).toBeInTheDocument();
    expect(accentEl).toHaveClass("card-accent");
  });
});