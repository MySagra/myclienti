"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";

/** Catches uncaught render errors (e.g. invalid API payloads) and shows the 500 screen. */
export default function Error({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorScreen code="500" messageKey="server" />;
}
