import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DishCard from "./DishCard";

test("renders dish details and formatted price", () => {
  const sampleDish = {
    id: 1,
    name: "Bruschetta Trio",
    category: "Starters",
    price: 9.5,
    dietary_label: "Vegetarian",
    description: "Toasted sourdough with tomato and basil.",
  };

  render(<DishCard dish={sampleDish} />);

  expect(screen.getByText("Bruschetta Trio")).toBeInTheDocument();
  expect(screen.getByText("Starters")).toBeInTheDocument();
  expect(screen.getByText("Vegetarian")).toBeInTheDocument();
  expect(screen.getByText("€9.50")).toBeInTheDocument();
});
