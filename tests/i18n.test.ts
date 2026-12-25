import assert from "node:assert/strict";
import { test } from "node:test";
import { routing } from "@/i18n/routing";
import en from "@/i18n/messages/en.json";

function keys(messages: object): string[] {
  return Object.entries(messages)
    .flatMap(([key, value]) =>
      typeof value === "string" ? [key] : keys(value).map((child) => `${key}.${child}`),
    )
    .sort();
}
for (const locale of routing.locales) {
  test(`${locale} has the complete translation catalog`, async () => {
    const messages = (
      await import(`../src/i18n/messages/${locale}.json`, { with: { type: "json" } })
    ).default;
    assert.deepEqual(keys(messages), keys(en));
  });
}
