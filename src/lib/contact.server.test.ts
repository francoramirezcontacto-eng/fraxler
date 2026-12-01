// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { contactEnv, handleContact, type ContactEnv } from "./contact.server";

const env: ContactEnv = { RESEND_API_KEY: "re_mock_test_only", CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_FROM_EMAIL: "web@fraxler.cl", CONTACT_FROM_NAME: "Fraxler Web", SITE_URL: "https://fraxler.cl" };
const valid = () => ({ nombre: "  Juan Pérez  ", correo: "juan@example.com", mensaje: "Quiero conversar sobre mi empresa.",
  area: "IA & Automatización", sourcePage: "/servicios/ia-automatizacion", website: "", startedAt: Date.now() - 5000 });
const request = (data: unknown, method = "POST", headers: Record<string, string> = {}) => new Request("https://fraxler.cl/api/contact", {
  method, headers: { "Content-Type": "application/json", ...headers }, ...(method === "POST" ? { body: JSON.stringify(data) } : {}),
});
const provider = () => vi.fn<typeof fetch>().mockResolvedValue(Response.json({ id: "mock-id" }));

describe("contact endpoint", () => {
  it.each([{ correo: "invalid" }, { nombre: " " }, { mensaje: "" }, { mensaje: "corto" },
    { area: "inventado" }, { telefono: "0".repeat(31) }, { empresa: "x".repeat(101) },
    { sourcePage: "x".repeat(301) }, { nombre: "Injection\nHeader" }, { startedAt: Date.now() + 100000 }])("rejects invalid fields %j", async (patch) => {
    const send = provider();
    const response = await handleContact(request({ ...valid(), ...patch }), env, send);
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ success: false, error: "validation_error" });
    expect(send).not.toHaveBeenCalled();
  });
  it("discards honeypot without sending", async () => {
    const send = provider();
    expect(await (await handleContact(request({ ...valid(), website: "bot.example" }), env, send)).json()).toEqual({ success: true });
    expect(send).not.toHaveBeenCalled();
  });
  it.each(["GET", "PUT", "DELETE", "OPTIONS", "HEAD", "PATCH"])("rejects %s", async (method) => {
    const send = provider();
    const response = await handleContact(request(null, method), env, send);
    expect(response.status).toBe(405); expect(response.headers.get("Allow")).toBe("POST");
    expect(send).not.toHaveBeenCalled();
  });
  it("sends a valid payload server-side with fixed from/to, reply-to, trimmed values and plain text", async () => {
    const send = provider();
    const response = await handleContact(request({ ...valid(), mensaje: "<script>alert('test')</script>" }), env, send);
    expect(await response.json()).toEqual({ success: true });
    const [url, options] = send.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    const email = JSON.parse(options!.body as string);
    expect(email.from).toBe("Fraxler Web <web@fraxler.cl>");
    expect(email.to).toEqual(["owner@example.com"]);
    expect(email.reply_to).toBe("juan@example.com");
    expect(email.text).toContain("Nombre:\nJuan Pérez\n");
    expect(email.text).toContain("https://fraxler.cl/servicios/ia-automatizacion");
    expect(email).not.toHaveProperty("html");
  });
  it("does not trust external source URLs", async () => {
    const send = provider();
    await handleContact(request({ ...valid(), sourcePage: "//evil.example", area: "" }), env, send);
    const email = JSON.parse(send.mock.calls[0]![1]!.body as string);
    expect(email.text).toContain("https://fraxler.cl/contacto");
    expect(email.subject).toBe("Nueva consulta desde fraxler.cl");
  });
  it.each(["failure", "network", "malformed"])("handles provider %s without leaking details", async (failure) => {
    const send = provider();
    if (failure === "network") send.mockRejectedValue(new Error("sensitive provider details"));
    else send.mockResolvedValue(Response.json({ message: "sensitive provider details" }, { status: failure === "failure" ? 403 : 200 }));
    const response = await handleContact(request(valid()), env, send);
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ success: false, error: "send_error" });
  });
  it("handles missing configuration without calling provider", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const send = provider();
    expect((await handleContact(request(valid()), {}, send)).status).toBe(503);
    expect(send).not.toHaveBeenCalled(); warn.mockRestore();
  });
  it("rejects malformed, oversized and cross-origin requests", async () => {
    const send = provider();
    expect((await handleContact(new Request("https://fraxler.cl/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{" }), env, send)).status).toBe(400);
    expect((await handleContact(request({ ...valid(), mensaje: "x".repeat(17000) }), env, send)).status).toBe(400);
    expect((await handleContact(request(valid(), "POST", { Origin: "https://evil.example" }), env, send)).status).toBe(403);
    expect((await handleContact(request(valid(), "POST", { "Content-Type": "text/plain" }), env, send)).status).toBe(415);
    expect(send).not.toHaveBeenCalled();
  });
  it("reads per-request Cloudflare bindings", () => {
    const req = Object.assign(request(valid()), { runtime: { cloudflare: { env } } });
    expect(contactEnv(req)).toBe(env);
  });
});
