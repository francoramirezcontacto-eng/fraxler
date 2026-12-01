// Runs the built Cloudflare-module Worker locally. All outbound fetches are mocked.
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import worker from "../.output/server/index.mjs";

const env = { RESEND_API_KEY: "re_mock_test_only", CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_FROM_EMAIL: "web@fraxler.cl", CONTACT_FROM_NAME: "Fraxler Web", SITE_URL: "https://fraxler.cl" };
const payload = { nombre: "Prueba local", correo: "visitor@example.com", mensaje: "Consulta de prueba sin envío real.",
  sourcePage: "/servicios/managed-it", website: "", startedAt: Date.now() - 5000 };
const originalFetch = globalThis.fetch;
let calls = 0;
let fail = false;
globalThis.fetch = async (url, options) => {
  assert.equal(url, "https://api.resend.com/emails");
  calls++;
  const email = JSON.parse(options.body);
  assert.equal(email.reply_to, "visitor@example.com");
  assert.deepEqual(email.to, ["owner@example.com"]);
  return Response.json(fail ? { error: "mock failure" } : { id: "mock-id" }, { status: fail ? 500 : 200 });
};
const invoke = (body, method = "POST", bindings = env) => worker.fetch(new Request("https://fraxler.cl/api/contact", {
  method, headers: { "Content-Type": "application/json", Origin: "https://fraxler.cl" },
  ...(method === "POST" ? { body: JSON.stringify(body) } : {}),
}), bindings, { waitUntil() {} });
try {
  assert.equal((await invoke(payload)).status, 200);
  assert.equal(calls, 1);
  assert.equal((await invoke({ ...payload, website: "bot" })).status, 200);
  assert.equal(calls, 1);
  assert.equal((await invoke({ ...payload, correo: "bad" })).status, 400);
  for (const method of ["GET", "HEAD", "OPTIONS", "PUT", "DELETE", "PATCH"]) {
    assert.equal((await invoke(null, method)).status, 405);
  }
  fail = true;
  assert.deepEqual(await (await invoke(payload)).json(), { success: false, error: "send_error" });
  assert.equal((await invoke(payload, "POST", {})).status, 503);
  async function scan(dir) {
    for (const item of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, item.name);
      if (item.isDirectory()) await scan(path);
      else if (/\.(js|html|json|map)$/.test(item.name)) {
        assert.doesNotMatch(await readFile(path, "utf8"), /RESEND_API_KEY|api\.resend\.com|re_mock_test_only|CONTACT_TO_EMAIL/, path);
      }
    }
  }
  await scan(".output/public");
  console.log("PASS: built Worker POST, validation, honeypot, 405, provider failure, missing bindings and client bundle isolation. No real email sent.");
} finally { globalThis.fetch = originalFetch; }
