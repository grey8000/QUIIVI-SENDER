"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { PageHero } from "@/components/marketing/page-hero";
import { Panel } from "@/components/marketing/panel";
import { ContactCards } from "@/components/marketing/contact/contact-cards";
import {
  ContactForm,
  type ContactPreset,
} from "@/components/marketing/contact/contact-form";
import { EnterpriseBand } from "@/components/marketing/contact/enterprise-band";
import { CtaBand } from "@/components/marketing/cta-band";

export default function ContactPage() {
  const { d } = useI18n();
  const c = d.contact;
  const [preset, setPreset] = useState<ContactPreset>();

  function requestVolumeQuote() {
    setPreset((current) => ({
      subject: "volumeQuote",
      volume: "xlarge",
      nonce: (current?.nonce ?? 0) + 1,
    }));
    document
      .getElementById("contact-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <PageHero
        kicker={c.kicker}
        title={c.title1}
        titleAccent={c.titleAccent}
        subtitle={c.subtitle}
      />

      <Panel className="mt-3 py-12 sm:mt-4 sm:py-14">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <ContactForm preset={preset} />
          <ContactCards />
        </div>
      </Panel>

      <EnterpriseBand onRequestQuote={requestVolumeQuote} />

      <CtaBand />
    </>
  );
}
