"use client";

import { useParams } from "next/navigation";
import { WebhookDetail } from "@/components/developers/webhook-detail";

export default function WebhookPage() {
  const { id } = useParams<{ id: string }>();

  return <WebhookDetail id={id} />;
}
