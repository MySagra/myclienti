"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** App misconfigured: API_URL / CLIENTI_API_KEY missing, or the API key is invalid/revoked (401/403). */
export default function ConfigErrorPage() {
  return <ErrorScreen image="/errors/config.svg" code="401" messageKey="config" />;
}
