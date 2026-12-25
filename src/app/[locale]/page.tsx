import { getTranslations } from "next-intl/server";
import { Checklist } from "@/components/Checklist";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Link } from "@/i18n/navigation";

export default async function Home() {
  const t = await getTranslations();
  return (
    <main className="mx-auto max-w-xl px-page py-20 sm:py-32 md:px-desktop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/ui-kit" className="text-focus underline underline-offset-4">
          {t("Home.kit")}
        </Link>
        <LanguageSwitcher />
      </div>
      <Checklist />
    </main>
  );
}
