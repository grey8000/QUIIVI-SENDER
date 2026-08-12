"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { AuthCard } from "@/components/auth/auth-card";

export default function LoginPage() {
  const { d } = useI18n();
  const a = d.auth;
  const router = useRouter();

  return (
    <AuthCard
      title={a.login.title1}
      titleAccent={a.login.titleAccent}
      subtitle={a.login.subtitle}
      switchLabel={a.login.switchLabel}
      switchLink={a.login.switchLink}
      switchHref="/signup"
    >
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          router.push("/dashboard");
        }}
      >
        <Field label={a.email} htmlFor="login-email">
          <Input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={a.emailPlaceholder}
          />
        </Field>

        <div className="grid gap-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor="login-password"
              className="text-[13px] font-medium text-foreground"
            >
              {a.password}
            </label>
            <Link
              href="/contact"
              className="text-[13px] text-muted-foreground transition-colors hover:text-accent"
            >
              {a.login.forgot}
            </Link>
          </div>
          <Input
            id="login-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder={a.login.passwordPlaceholder}
          />
        </div>

        <Button type="submit" size="lg" className="w-full rounded-full">
          {a.login.submit}
          <ArrowRight className="size-4" />
        </Button>
      </form>
    </AuthCard>
  );
}
