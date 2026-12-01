import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, Globe, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Sections";
import { CONTACT } from "@/lib/site";
import { CONTACT_SERVICES, CONTACT_SOURCE_KEY, contactSource } from "@/lib/contact";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto · Cuéntanos tu proyecto | Fraxler" },
      { name: "description", content: "Conversemos sobre tu empresa. Fraxler, tecnología y marketing en Puerto Montt, Chile. +56 9 5405 1814." },
      { property: "og:title", content: "Contacto · Fraxler" },
      { property: "og:description", content: "Cuéntanos qué quieres mejorar en tu empresa." },
    ],
  }),
  component: Contacto,
});

const field = "mt-2 w-full rounded-md border bg-background px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20";

export function Contacto() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const submitting = useRef(false);
  const startedAt = useRef(0);
  const sourcePage = useRef("/contacto");
  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const stored = sessionStorage.getItem(CONTACT_SOURCE_KEY);
      sessionStorage.removeItem(CONTACT_SOURCE_KEY);
      const referrer = document.referrer ? new URL(document.referrer) : null;
      sourcePage.current = contactSource(stored || (referrer?.origin === location.origin ? referrer.pathname : "/contacto"));
    } catch { sourcePage.current = "/contacto"; }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ ...data, startedAt: startedAt.current, sourcePage: sourcePage.current }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("send_error");
      form.reset();
      startedAt.current = Date.now();
      setStatus("success");
    } catch { setStatus("error"); }
    finally { submitting.current = false; }
  }

  return (
    <>
      <PageHero background="dots" eyebrow="Contacto" title={<>Cuéntanos tu <span className="text-primary">proyecto.</span></>}
        text="Cuéntanos qué quieres mejorar y conversemos sobre cómo la tecnología y las herramientas digitales pueden ayudarte." />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <form onSubmit={onSubmit} aria-busy={status === "sending"} className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Dejar vacío" /></div>
            <label className="text-sm font-medium">Nombre<input required name="nombre" minLength={2} maxLength={100} autoComplete="name" className={field} /></label>
            <label className="text-sm font-medium">Empresa<input name="empresa" maxLength={100} autoComplete="organization" className={field} /></label>
            <label className="text-sm font-medium">Correo<input required type="email" name="correo" maxLength={255} autoComplete="email" className={field} /></label>
            <label className="text-sm font-medium">Teléfono<input type="tel" name="telefono" maxLength={30} autoComplete="tel" className={field} /></label>
            <label className="text-sm font-medium sm:col-span-2">¿En qué podemos ayudarte?
              <select name="area" className={field} defaultValue="">
                <option value="">Selecciona un área (opcional)</option>
                {CONTACT_SERVICES.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium sm:col-span-2">Mensaje<textarea required name="mensaje" rows={6} minLength={10} maxLength={2000} className={field} /></label>
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" disabled={status === "sending"} className="h-12 w-full px-8 sm:w-auto">{status === "sending" ? "Enviando..." : "Enviar consulta"}</Button>
              <p className="mt-4 text-sm text-muted-foreground" role="status" aria-live="polite" aria-atomic="true">
                {status === "success" && "Tu mensaje fue enviado correctamente. Nos pondremos en contacto contigo."}
                {status === "error" && "No pudimos enviar tu mensaje. Inténtalo nuevamente o contáctanos por WhatsApp."}
                {status === "sending" && "Enviando tu consulta…"}
              </p>
            </div>
          </form>
          <aside className="lg:col-span-5">
            <div className="rounded-xl bg-navy p-8 text-navy-foreground md:p-10">
              <h2 className="text-2xl font-semibold">Fraxler</h2>
              <ul className="mt-8 space-y-5 text-navy-muted">
                <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" />{CONTACT.city}</li>
                <li className="flex gap-3"><Phone className="size-5 shrink-0 text-primary" /><a href={`tel:+${CONTACT.phoneRaw}`} className="hover:text-navy-foreground">{CONTACT.phone}</a></li>
                <li className="flex gap-3"><Mail className="size-5 shrink-0 text-primary" /><a href={`mailto:${CONTACT.email}`} className="break-all hover:text-navy-foreground">{CONTACT.email}</a></li>
                <li className="flex gap-3"><Globe className="size-5 shrink-0 text-primary" />{CONTACT.web}</li>
              </ul>
              <Button asChild size="lg" className="mt-10 h-12 w-full">
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> Hablar por WhatsApp</a>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
