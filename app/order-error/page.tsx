"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

/** The backend rejected the order (e.g. a product is no longer available). */
export default function OrderErrorPage() {
  return <ErrorScreen image="/errors/order.svg" code="400" messageKey="order" href="/cart" linkKey="common.backToCart" />;
}
