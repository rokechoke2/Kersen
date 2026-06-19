"use client";

import type { Localized } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";

type HeadingTone = "default" | "onColor";

interface SectionHeadingProps {
  title: Localized;
  subtitle?: Localized;
  eyebrow?: Localized;
  tone?: HeadingTone;
  align?: "left" | "center";
}

const toneClasses: Record<HeadingTone, { title: string; subtitle: string }> = {
  default: {
    title: "text-primary",
    subtitle: "text-foreground/70",
  },
  onColor: {
    title: "text-primary-foreground",
    subtitle: "text-primary-foreground/75",
  },
};

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  tone = "default",
  align = "left",
}: SectionHeadingProps) {
  const { t } = useLanguage();
  const styles = toneClasses[tone];

  return (
    <div className={align === "center" ? "flex flex-col items-center text-center" : ""}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          <span aria-hidden className="h-px w-6 bg-accent" />
          {t(eyebrow)}
        </span>
      )}
      <h2
        className={`font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl ${styles.title}`}
      >
        {t(title)}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-xl text-base ${styles.subtitle}`}>{t(subtitle)}</p>
      )}
    </div>
  );
}
