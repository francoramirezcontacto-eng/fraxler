import { CONTACT } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Fraxler por WhatsApp (abre en una pestaña nueva)"
      title="Conversemos por WhatsApp"
      className="whatsapp-float fixed z-40 flex items-center justify-end overflow-hidden rounded-full text-white shadow-lg shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      style={{ right: "max(1.25rem, env(safe-area-inset-right))", bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      <span className="whatsapp-float-label" aria-hidden="true">¡Conversemos!</span>
      <span className="flex h-full w-16 shrink-0 items-center justify-center">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.67 15L2 22l5-1.33A10 10 0 1 0 12 2Z" />
        </svg>
      </span>
    </a>
  );
}
