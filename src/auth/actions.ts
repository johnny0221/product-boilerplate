"use server";

import { signIn as logtoSignIn, signOut as logtoSignOut } from "@logto/next/server-actions";
import { hasLocale, type Locale } from "next-intl";
import { routing } from "@/i18n/routing";
import { logtoConfig } from "./config";

export async function signIn(locale: Locale) {
  if (!logtoConfig || !hasLocale(routing.locales, locale))
    throw new Error("Invalid sign-in configuration");
  await logtoSignIn(logtoConfig, {
    redirectUri: logtoConfig.baseUrl + "/callback",
    extraParams: { ui_locales: locale },
  });
}

export async function signOut() {
  if (!logtoConfig) throw new Error("Sign-out is not configured");
  await logtoSignOut(logtoConfig);
}
