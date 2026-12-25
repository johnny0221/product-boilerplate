import { getLocale, getTranslations } from "next-intl/server";
import { signIn } from "@/auth/actions";
import { authEnabled, getCurrentUser } from "@/auth/session";
import { Button } from "@/components/Button";
import { Checklist } from "@/components/Checklist";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Link } from "@/i18n/navigation";

export default async function Home({ searchParams }: PageProps<"/[locale]">) {
  const [t, locale, user, query] = await Promise.all([
    getTranslations(),
    getLocale(),
    getCurrentUser(),
    searchParams,
  ]);
  return (
    <main className="mx-auto max-w-xl px-page py-20 sm:py-32 md:px-desktop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/ui-kit" className="text-focus underline underline-offset-4">
          {t("Home.kit")}
        </Link>
        <LanguageSwitcher />
        {user ? (
          <Link href="/account" className="text-focus underline underline-offset-4">
            {t("Auth.account")}
          </Link>
        ) : (
          authEnabled && (
            <form action={signIn.bind(null, locale)}>
              <Button type="submit" data-testid="sign-in">
                {t("Auth.signIn")}
              </Button>
            </form>
          )
        )}
      </div>
      {query.auth === "failed" && (
        <p role="alert" className="mt-4">
          {t("Auth.failed")}
        </p>
      )}
      <Checklist />
    </main>
  );
}
