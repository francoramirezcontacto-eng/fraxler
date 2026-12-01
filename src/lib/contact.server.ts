import { z } from "zod";
import { CONTACT_SERVICES, contactSource } from "./contact";

const line = (max: number) => z.string().trim().max(max).refine((s) => !/[\r\n\x00]/.test(s));
const schema = z.object({
  nombre: line(100).pipe(z.string().min(2)),
  empresa: line(100).optional().default(""),
  correo: line(255).pipe(z.string().email()),
  telefono: line(30).optional().default(""),
  area: z.enum(["", ...CONTACT_SERVICES]).optional().default(""),
  mensaje: z.string().trim().min(10).max(2000),
  sourcePage: z.string().max(300).optional(),
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().finite().positive(),
});
export type ContactEnv = Partial<Record<"RESEND_API_KEY" | "CONTACT_TO_EMAIL" | "CONTACT_FROM_EMAIL" | "CONTACT_FROM_NAME" | "SITE_URL", string>>;
const MAX_BODY = 16 * 1024;
const json = (status: number, error?: string) => Response.json(
  error ? { success: false, error } : { success: true },
  { status, headers: { "Cache-Control": "no-store", ...(status === 405 ? { Allow: "POST" } : {}) } },
);

export function contactEnv(request: Request): ContactEnv {
  // Nitro cloudflare-module attaches the bindings to the original Request.
  const runtime = (request as Request & { runtime?: { cloudflare?: { env?: ContactEnv } } }).runtime;
  return runtime?.cloudflare?.env ?? process.env;
}

async function readBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BODY) throw new Error("body_size");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("body_missing");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) { await reader.cancel(); throw new Error("body_size"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function handleContact(request: Request, env: ContactEnv, send: typeof fetch = fetch): Promise<Response> {
  if (request.method !== "POST") return json(405, "method_not_allowed");
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") return json(415, "validation_error");
  // Browser cross-origin requests are rejected. This is not a bot-proof rate limit.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json(403, "validation_error");
  let raw: unknown;
  try { raw = await readBody(request); } catch { return json(400, "validation_error"); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return json(400, "validation_error");
  const data = parsed.data;
  if (data.website.trim()) return json(200); // Silently discard honeypot submissions; never contact provider.
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < 1500) return json(400, "validation_error");

  const config = z.object({
    RESEND_API_KEY: z.string().min(10).refine((s) => s.startsWith("re_") && !s.includes("xxxxxxxx")),
    CONTACT_TO_EMAIL: z.string().email(), CONTACT_FROM_EMAIL: z.string().email(),
    CONTACT_FROM_NAME: line(80).pipe(z.string().min(1)).refine((s) => !/[<>\"]/.test(s)),
    SITE_URL: z.string().url().refine((s) => /^https?:\/\//.test(s)),
  }).safeParse(env);
  if (!config.success) {
    if (import.meta.env.DEV) console.warn("[contact] Configuración de correo incompleta: revisa las variables de .env.example.");
    return json(503, "send_error");
  }
  const settings = config.data;
  const source = new URL(contactSource(data.sourcePage), new URL(settings.SITE_URL).origin).href;
  // Plain text intentionally avoids rendering any user-supplied HTML.
  const text = ["NUEVA CONSULTA FRAXLER", `Nombre:\n${data.nombre}`, `Empresa:\n${data.empresa || "No indicada"}`,
    `Correo:\n${data.correo}`, `Teléfono:\n${data.telefono || "No indicado"}`,
    `Servicio de interés:\n${data.area || "No indicado"}`, `Origen:\n${source}`,
    `Mensaje:\n${data.mensaje}`, `Fecha (UTC):\n${new Date().toISOString()}`].join("\n\n");
  try {
    const response = await send("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${settings.RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ from: `${settings.CONTACT_FROM_NAME} <${settings.CONTACT_FROM_EMAIL}>`,
        to: [settings.CONTACT_TO_EMAIL], reply_to: data.correo,
        subject: `Nueva consulta desde fraxler.cl${data.area ? ` — ${data.area}` : ""}`, text }),
    });
    if (!response.ok) return json(502, "send_error");
    const result = await response.json() as { id?: unknown };
    if (typeof result.id !== "string" || !result.id) return json(502, "send_error");
    return json(200);
  } catch { return json(502, "send_error"); }
}
