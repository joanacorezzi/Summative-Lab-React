import React from "react";
import { render, screen } from "@testing-library/react";
import AddProductPage from "./AddProductPage";

//test to make sure the add products page loads 
test("renders Add Product heading and button", () => {
  render(<AddProductPage />); //render the component on the screen

  const heading = screen.getByText(/Add Product/i); //find the main heading
  const button = screen.getByRole("button", { name: /Add/i }); //find the add button

  //make sure both are present
  expect(heading).toBeTruthy();
  expect(button).toBeTruthy();
});
