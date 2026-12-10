"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** Unexpected error: the backend answered with something we can't handle. */
export default function ServerErrorPage() {
  return <ErrorScreen code="500" messageKey="server" />;
}
