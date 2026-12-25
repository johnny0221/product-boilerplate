import { getTranslations } from "next-intl/server";
import { signOut } from "@/auth/actions";
import { requireUser } from "@/auth/session";
import { Button } from "@/components/Button";
import { Link } from "@/i18n/navigation";

export default async function Account() {
  const [user, t] = await Promise.all([requireUser(), getTranslations("Auth")]);
  return (
    <main className="mx-auto grid max-w-xl justify-items-start gap-4 px-page py-20 md:px-desktop">
      <Link href="/" className="text-focus underline underline-offset-4">
        {t("home")}
      </Link>
      <h1 className="text-4xl">{t("account")}</h1>
      {user.name && <p>{user.name}</p>}
      <p>
        {t("userId")}: <bdi>{user.id}</bdi>
      </p>
      <form action={signOut}>
        <Button type="submit" variant="secondary" data-testid="sign-out">
          {t("signOut")}
        </Button>
      </form>
    </main>
  );
}
