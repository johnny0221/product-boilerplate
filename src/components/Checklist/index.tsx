"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { panel } from "@/components/panel";
import { useChecklistQuery } from "@/domains/checklist/useChecklistQuery";
import { cn } from "@/lib/cn";

export function Checklist() {
  const t = useTranslations("Home");
  const labels = new Map([
    ["Start the app", t("start")],
    ["Connect Supabase", t("connect")],
    ["Deploy to Vercel", t("deploy")],
  ]);
  const { data, isError, isFetching, refetch } = useChecklistQuery();

  return (
    <>
      <h1 className="mt-3 text-4xl">{t("heading")}</h1>
      <section aria-label={t("sample")} className={cn(panel, "mt-8 p-card shadow-panel")}>
        <div className="flex items-center justify-between gap-4">
          <output className="text-sm text-muted">
            {isError
              ? t("error")
              : data
                ? t("progress", { completed: data.completed, total: data.tasks.length })
                : t("loading")}
          </output>
          <Button onClick={() => refetch()} disabled={isFetching}>
            {t("refresh")}
          </Button>
        </div>
        <ul className="mt-4 divide-y divide-divider">
          {data?.tasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between gap-3 py-4">
              <span className={cn("font-medium", task.done && "text-muted line-through")}>
                {labels.get(task.title) ?? task.title}
              </span>
              <Tag className="shrink-0" variant={task.done ? "accent" : "neutral"}>
                {task.done ? t("done") : t("todo")}
              </Tag>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-4 text-sm text-muted">{t("note")}</p>
    </>
  );
}
