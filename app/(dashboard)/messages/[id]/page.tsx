"use client";

import { useParams } from "next/navigation";
import { MessageDetail } from "@/components/messages/message-detail";

export default function MessagePage() {
  const { id } = useParams<{ id: string }>();

  return <MessageDetail id={id} />;
}
