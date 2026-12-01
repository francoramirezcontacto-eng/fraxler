import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ProjectGallery } from "./Projects";
afterEach(cleanup);
it("shows one capture at a time and navigates with buttons and keyboard", () => {
  render(<ProjectGallery title="Proyecto" images={[{ src: "/one.png", caption: "Inicio" }, { src: "/two.png", caption: "Reportes" }]} />);
  expect(screen.getAllByRole("img")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Imagen siguiente" }));
  expect(screen.getByRole("img")).toHaveAttribute("src", "/two.png");
  fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowRight" });
  expect(screen.getByRole("img")).toHaveAttribute("src", "/one.png");
  fireEvent.click(screen.getByRole("button", { name: "Ver imágenes de Proyecto" }));
  const dialog = screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: "Imagen siguiente" }));
  expect(within(dialog).getByRole("img")).toHaveAttribute("src", "/two.png");
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
