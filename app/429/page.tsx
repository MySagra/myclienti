"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** The backend rate limiter rejected the request. */
export default function TooManyRequestsPage() {
  return <ErrorScreen image="/errors/too-many-requests.svg" code="429" messageKey="tooManyRequests" />;
}
