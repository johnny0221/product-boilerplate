import "server-only";
import { getLogtoContext } from "@logto/next/server-actions";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { logtoConfig } from "./config";
import type { AuthUser } from "./types";

export const authEnabled = Boolean(logtoConfig);

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!logtoConfig) return null;
  const { isAuthenticated, claims } = await getLogtoContext(logtoConfig);
  if (!isAuthenticated || !claims?.sub || !(claims.exp > Date.now() / 1000)) return null;
  return { id: claims.sub, name: claims.name || claims.username || null };
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) return redirect({ href: "/", locale: await getLocale() });
  return user;
}
