import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import HomePage from "@/app/page";

test("the home page shows the site name as its main heading", () => {
  render(<HomePage />);

  expect(screen.getByRole("heading", { level: 1, name: "Inkwell" })).toBeDefined();
});
