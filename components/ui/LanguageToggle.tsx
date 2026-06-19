"use client";

import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t(ui.languageToggle.label)}
      className="rounded-full border border-accent/40 px-3 py-1.5 text-xs font-semibold tracking-wide text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      {locale === "es" ? "EN" : "ES"}
    </button>
  );
}
