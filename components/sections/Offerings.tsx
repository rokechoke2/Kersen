"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MapPinIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import { useDragScroll } from "@/hooks/useDragScroll";

const { offerings, locations } = siteConfig;

export function Offerings() {
  const { t } = useLanguage();
  const locationsRef = useDragScroll<HTMLUListElement>();

  return (
    <Section id="offerings" stacked className="overflow-hidden bg-background">
      <SectionHeading
        eyebrow={offerings.eyebrow}
        title={offerings.title}
        subtitle={offerings.subtitle}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
        {offerings.image && (
          <Reveal>
            <figure className="relative w-full overflow-hidden rounded-[1.75rem] border-4 border-accent/25 shadow-xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={offerings.image}
                  alt={t(offerings.title)}
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              {offerings.imageCaption && (
                <>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-secondary/80 to-transparent"
                  />
                  <figcaption className="absolute inset-x-4 bottom-4 text-sm font-medium text-accent">
                    {t(offerings.imageCaption)}
                  </figcaption>
                </>
              )}
            </figure>
          </Reveal>
        )}

        {locations.image && (
          <Reveal delay={0.08}>
            <figure className="relative w-full overflow-hidden rounded-[1.75rem] border-4 border-accent/25 shadow-xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={locations.image}
                  alt={t(locations.title)}
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </Reveal>
        )}
      </div>

      <div className="mt-14">
        <Reveal>
          {locations.eyebrow && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span aria-hidden className="h-px w-6 bg-accent" />
              {t(locations.eyebrow)}
            </span>
          )}
          <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-primary md:text-3xl">
            {t(locations.title)}
          </h3>
          {locations.subtitle && (
            <p className="mt-2 max-w-xl text-base text-foreground/70">
              {t(locations.subtitle)}
            </p>
          )}
        </Reveal>

        <ul
          ref={locationsRef}
          className="mt-7 -mx-6 flex snap-x snap-proximity scroll-px-6 gap-3 overflow-x-auto px-6 pb-4 select-none cursor-grab active:cursor-grabbing md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 md:cursor-auto md:select-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {locations.items.map((location, index) => (
            <li
              key={location.city.es}
              className="w-[74vw] shrink-0 snap-start sm:w-[56vw] md:w-auto"
            >
              <Reveal delay={index * 0.05}>
                <div className="group flex flex-col rounded-2xl border border-foreground/10 bg-muted/60 p-4 transition-colors hover:border-accent/50">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <h4 className="font-heading text-lg font-semibold text-primary">
                      {t(location.city)}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm text-foreground/70">
                    {t(location.detail)}
                  </p>
                  {location.mapUrl && (
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-accent transition-colors hover:text-coffee"
                    >
                      {t(ui.locations.viewMap)}
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
