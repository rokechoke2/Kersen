"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Localized, SectionId } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { WhatsAppIcon } from "@/components/ui/icons";

const { business, contact } = siteConfig;
const navSections: SectionId[] = siteConfig.sections.filter((id) => id !== "hero");

function navLabel(id: SectionId): Localized {
  return ui.nav[id];
}

export function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(business.whatsapp, t(contact.whatsappMessage));

  return (
    <header className="sticky top-0 z-50 border-b border-accent/20 bg-secondary/90 text-secondary-foreground backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <a href="#hero" className="flex items-center gap-2.5">
          {business.logo && (
            <Image
              src={business.logo}
              alt={business.name}
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl ring-1 ring-accent/40"
            />
          )}
          <span className="font-heading text-lg font-semibold tracking-wide text-accent">
            {business.logoText ?? business.name}
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navSections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-sm font-medium text-secondary-foreground/80 transition-colors hover:text-accent"
              >
                {t(navLabel(id))}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(ui.whatsapp.aria)}
            className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04] md:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden lg:inline">{t(ui.whatsapp.cta)}</span>
          </a>
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? t(ui.menu.close) : t(ui.menu.open)}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-accent md:hidden"
          >
            <span className="text-xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-accent/20 px-6 py-4 md:hidden">
          {navSections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-base font-medium text-secondary-foreground/85 transition-colors hover:text-accent"
            >
              {t(navLabel(id))}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            aria-label={t(ui.whatsapp.aria)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t(ui.whatsapp.cta)}
          </a>
        </div>
      )}
    </header>
  );
}
