import { createFileRoute } from "@tanstack/react-router";
import { contactEnv, handleContact } from "@/lib/contact.server";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: { ANY: ({ request }) => handleContact(request, contactEnv(request)) },
  },
});
