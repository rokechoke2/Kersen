"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { CoffeeIcon } from "@/components/ui/icons";

const { hero } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden bg-secondary text-secondary-foreground"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-coffee/40 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <CoffeeIcon className="h-4 w-4" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-secondary-foreground md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-secondary-foreground/75 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <WhatsAppButton variant="gold" label={t(hero.ctaText)} />
            <a
              href="#offerings"
              className="inline-flex h-12 items-center justify-center rounded-full border border-secondary-foreground/25 px-6 text-sm font-medium text-secondary-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {t(siteConfig.offerings.eyebrow ?? siteConfig.offerings.title)}
            </a>
          </div>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal
            delay={0.1}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -rotate-6 rounded-[2.75rem] bg-accent/25"
            />
            <div className="relative aspect-[4/5] w-full rotate-2 overflow-hidden rounded-[2.75rem] border-[6px] border-accent/30 shadow-2xl">
              <Image
                src={hero.backgroundImage}
                alt={t(hero.title)}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 340px"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute -left-4 -top-4 flex h-16 w-16 -rotate-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg"
            >
              <CoffeeIcon className="h-8 w-8" />
            </span>
          </Reveal>
        )}
      </div>
    </section>
  );
}
