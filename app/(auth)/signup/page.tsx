"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { AuthCard } from "@/components/auth/auth-card";

export default function SignupPage() {
  const { d } = useI18n();
  const a = d.auth;
  const router = useRouter();

  return (
    <AuthCard
      badge={a.signup.badge}
      title={a.signup.title1}
      titleAccent={a.signup.titleAccent}
      subtitle={a.signup.subtitle}
      switchLabel={a.signup.switchLabel}
      switchLink={a.signup.switchLink}
      switchHref="/login"
    >
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          router.push("/dashboard");
        }}
      >
        <Field label={a.signup.name} htmlFor="signup-name">
          <Input
            id="signup-name"
            name="name"
            required
            autoComplete="name"
            placeholder={a.signup.namePlaceholder}
          />
        </Field>

        <Field label={a.email} htmlFor="signup-email">
          <Input
            id="signup-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={a.emailPlaceholder}
          />
        </Field>

        <Field
          label={a.password}
          htmlFor="signup-password"
          hint={a.signup.passwordHint}
        >
          <Input
            id="signup-password"
            name="password"
            type="password"
            required
            minLength={12}
            autoComplete="new-password"
            placeholder={a.signup.passwordPlaceholder}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full rounded-full">
          {a.signup.submit}
          <ArrowRight className="size-4" />
        </Button>

        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          {a.signup.consentBefore}{" "}
          <Link href="/contact" className="text-foreground underline underline-offset-2">
            {a.signup.terms}
          </Link>{" "}
          {a.signup.consentMiddle}{" "}
          <Link href="/contact" className="text-foreground underline underline-offset-2">
            {a.signup.privacy}
          </Link>
          .
        </p>
      </form>
    </AuthCard>
  );
}
