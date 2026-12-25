"use client";

import { hasLocale, useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { languageNames, routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Common");
  return (
    <select
      className="min-h-control rounded-control border border-muted bg-surface px-3 text-sm font-bold"
      aria-label={t("language")}
      value={locale}
      data-testid="language"
      onChange={(event) => {
        const next = event.currentTarget.value;
        if (hasLocale(routing.locales, next))
          router.replace(pathname + window.location.search + window.location.hash, {
            locale: next,
            scroll: false,
          });
      }}
    >
      {routing.locales.map((lang) => (
        <option key={lang} lang={lang} value={lang}>
          {languageNames[lang]}
        </option>
      ))}
    </select>
  );
}
