"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** The backend returned no available categories: nothing can be ordered yet. */
export default function EmptyMenuPage() {
  return <ErrorScreen image="/errors/empty-menu.svg" messageKey="emptyMenu" href="/menu" linkKey="errors.emptyMenuRetry" />;
}
