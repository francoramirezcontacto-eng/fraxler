import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Contacto } from "./contacto";
import { CONTACT_SOURCE_KEY } from "@/lib/contact";
vi.mock("@tanstack/react-router", () => ({ createFileRoute: () => (options: unknown) => options }));
vi.mock("@/components/site/Sections", () => ({ PageHero: () => <h1>Contacto</h1> }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); sessionStorage.clear(); });
function fill() {
  fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Juan Pérez" } });
  fireEvent.change(screen.getByLabelText("Correo"), { target: { value: "juan@example.com" } });
  fireEvent.change(screen.getByLabelText("Mensaje"), { target: { value: "Necesito ayuda con mi empresa." } });
  return screen.getByRole("button", { name: "Enviar consulta" }).closest("form")!;
}
it("posts once, announces progress and success, clears fields and retains source", async () => {
  let resolve!: (value: Response) => void;
  const send = vi.fn().mockImplementation(() => new Promise<Response>((done) => { resolve = done; }));
  vi.stubGlobal("fetch", send);
  sessionStorage.setItem(CONTACT_SOURCE_KEY, "/servicios/managed-it");
  render(<Contacto />);
  const form = fill();
  fireEvent.submit(form); fireEvent.submit(form);
  expect(send).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button", { name: "Enviando..." })).toBeDisabled();
  expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  expect(send.mock.calls[0]![0]).toBe("/api/contact");
  expect(JSON.parse(send.mock.calls[0]![1].body).sourcePage).toBe("/servicios/managed-it");
  resolve({ ok: true, json: async () => ({ success: true }) } as Response);
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Tu mensaje fue enviado correctamente"));
  expect(screen.getByLabelText("Nombre")).toHaveValue("");
  expect(form.innerHTML).not.toContain("mailto:");
});
it.each(["network", "http"])("keeps input and restores button after a %s error", async (kind) => {
  const send = vi.fn();
  if (kind === "network") send.mockRejectedValue(new Error("private details"));
  else send.mockResolvedValue({ ok: false, json: async () => ({ success: false, error: "send_error" }) });
  vi.stubGlobal("fetch", send);
  render(<Contacto />); fireEvent.submit(fill());
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("No pudimos enviar tu mensaje"));
  expect(screen.getByLabelText("Nombre")).toHaveValue("Juan Pérez");
  expect(screen.getByRole("button", { name: "Enviar consulta" })).not.toBeDisabled();
  expect(screen.queryByText("private details")).not.toBeInTheDocument();
});
