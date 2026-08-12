"use client";

import { useParams } from "next/navigation";
import { ContactDetail } from "@/components/contacts/contact-detail";

export default function ContactPage() {
  const { id } = useParams<{ id: string }>();

  return <ContactDetail id={id} />;
}
