"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { CoffeeIcon } from "@/components/ui/icons";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section
      id="about"
      className="overflow-hidden bg-primary text-primary-foreground"
      topDivider={<WaveDivider className="fill-primary" />}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Reveal delay={0.05} className="order-last md:order-first">
          <div className="relative mx-auto w-full max-w-md">
            <span
              aria-hidden
              className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-accent/25"
            />
            <div className="relative aspect-[4/5] w-full rotate-2 overflow-hidden rounded-[2.5rem] border-[6px] border-accent/40 shadow-2xl">
              {about.image && (
                <Image
                  src={about.image}
                  alt={t(about.title)}
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover"
                />
              )}
            </div>
            <span
              aria-hidden
              className="absolute -bottom-4 -right-4 flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg"
            >
              <CoffeeIcon className="h-8 w-8" />
            </span>
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} tone="onColor" />
          <div className="mt-5 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-primary-foreground/80 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {about.highlights.map((highlight) => (
                <div
                  key={highlight.value}
                  className="rounded-2xl border border-accent/25 bg-secondary-foreground/5 p-3 text-center"
                >
                  <dt className="font-heading text-2xl font-semibold text-accent">
                    {highlight.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-primary-foreground/70">
                    {t(highlight.label)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
