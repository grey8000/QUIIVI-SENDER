import { Hero } from "@/components/marketing/hero";
import { LogoStrip } from "@/components/marketing/logo-strip";
import { Audiences } from "@/components/marketing/audiences";
import { BentoFeatures } from "@/components/marketing/bento-features";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { StatsBand } from "@/components/marketing/stats-band";
import { CodeSection } from "@/components/marketing/code-section";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";
import { Testimonial } from "@/components/marketing/testimonial";
import { CtaBand } from "@/components/marketing/cta-band";

/**
 * L'ordre raconte l'histoire : à qui ça s'adresse, ce que ça fait, comment on
 * s'en sert en trois clics — et seulement ensuite le code, pour les équipes
 * techniques.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <Audiences />
      <BentoFeatures />
      <HowItWorks />
      <StatsBand />
      <CodeSection />
      <PricingTeaser />
      <Testimonial />
      <CtaBand />
    </>
  );
}
