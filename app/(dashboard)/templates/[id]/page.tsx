"use client";

import { useParams } from "next/navigation";
import { TemplateForm } from "@/components/templates/template-form";

export default function TemplatePage() {
  const { id } = useParams<{ id: string }>();

  return <TemplateForm id={id} />;
}
