"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** Backend unreachable or temporarily down (network error, 502/503/504). */
export default function UnavailablePage() {
  return <ErrorScreen image="/errors/unavailable.svg" code="503" messageKey="unavailable" />;
}
