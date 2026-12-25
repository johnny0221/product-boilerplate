import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["zh-TW", "en"],
  defaultLocale: "zh-TW",
  localePrefix: "as-needed",
});

export const languageNames = { "zh-TW": "繁體中文", en: "English" } satisfies Record<
  (typeof routing.locales)[number],
  string
>;
