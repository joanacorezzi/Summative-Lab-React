import React from "react";
import { render, screen } from "@testing-library/react";
import Hello from "./Hello";

test("renders hello text", () => {
  render(<Hello />);
  const headingElement = screen.getByText(/Hello Admin Portal/i);
  expect(headingElement).toBeTruthy();
});
