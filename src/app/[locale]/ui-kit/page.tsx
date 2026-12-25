"use client";

import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useMemo, useState, useEffect, type ReactNode } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { CookingPotIcon } from "@phosphor-icons/react/dist/ssr/CookingPot";
import { Accordion } from "@/components/Accordion";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Checkbox } from "@/components/Checkbox";
import { Chip } from "@/components/Chip";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { RadioGroup } from "@/components/RadioGroup";
import { Rating } from "@/components/Rating";
import { Select } from "@/components/Select";
import { Skeleton } from "@/components/Skeleton";
import { Stepper } from "@/components/Stepper";
import { Table } from "@/components/Table";
import { Tag } from "@/components/Tag";
import { Toggle } from "@/components/Toggle";
import { useAppForm } from "@/components/Form";

function Sample({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="grid min-w-0 content-start gap-3">
      <h2 className="text-xl">{name}</h2>
      {children}
    </section>
  );
}

export default function Kit() {
  const t = useTranslations("Kit");
  const ingredients = useMemo(
    () => [
      { id: "penne", ingredient: t("penne"), quantity: 180, unit: t("grams") },
      { id: "tomatoes", ingredient: t("tomatoes"), quantity: 220, unit: t("grams") },
    ],
    [t],
  );
  const columns: ColumnDef<(typeof ingredients)[number]>[] = useMemo(
    () => [
      { accessorKey: "ingredient", header: t("ingredient") },
      { accessorKey: "quantity", header: t("quantity") },
      { accessorKey: "unit", header: t("unit") },
    ],
    [t],
  );
  const collections = [
    { value: "dinner", label: t("dinner") },
    { value: "lunch", label: t("lunch") },
  ];
  const units = [
    { value: "metric", label: t("metric") },
    { value: "us", label: t("us") },
  ];
  const steps = [t("prep"), t("cook"), t("serve")];

  const [mode, setMode] = useState("system");
  useEffect(() => {
    if (mode === "system") return;
    const root = document.documentElement;
    const previous = root.getAttribute("data-mode");
    root.dataset.mode = mode;
    return () => {
      if (previous) root.dataset.mode = previous;
      else delete root.dataset.mode;
    };
  }, [mode]);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");
  const [collection, setCollection] = useState("dinner");
  const [step, setStep] = useState(0);
  const [vegetarian, setVegetarian] = useState(false);
  const [quick, setQuick] = useState(true);
  const [mixed, setMixed] = useState(true);
  const form = useAppForm({
    defaultValues: {
      recipe: t("recipe"),
      collection: "dinner",
      units: "metric",
      cooking: false,
      starred: true,
      rating: 0,
    },
    onSubmit: ({ value }) => {
      setSaved(
        `${value.recipe.trim()} · ${collections.find((item) => item.value === value.collection)?.label}`,
      );
      setOpen(false);
    },
  });
  return (
    <main className="mx-auto max-w-6xl px-page py-section md:px-desktop">
      <header className="flex flex-wrap items-center justify-between gap-grid border-b border-divider pb-6">
        <div>
          <div className="flex items-center gap-3">
            <CookingPotIcon aria-hidden className="size-icon-feature" />
            <h1 className="text-2xl sm:text-3xl">{t("title")}</h1>
          </div>
          <p className="mt-2 text-muted">{t("intro")}</p>
        </div>
        <LanguageSwitcher />
        <RadioGroup
          label={t("theme")}
          orientation="horizontal"
          options={[
            { label: t("system"), value: "system" },
            { label: t("light"), value: "light" },
            { label: t("dark"), value: "dark" },
          ]}
          value={mode}
          onValueChange={setMode}
        />
      </header>
      <div className="grid gap-x-section gap-y-section pt-section md:grid-cols-2">
        <Sample name={t("buttons")}>
          <div className="flex flex-wrap gap-2">
            <Button data-testid="open-save" onClick={() => setOpen(true)}>
              {t("saveRecipe")}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                form.reset();
                setSaved("");
              }}
            >
              {t("reset")}
            </Button>
            <Button disabled>{t("disabled")}</Button>
          </div>
          <Modal
            open={open}
            onOpenChange={setOpen}
            title={t("saveRecipe")}
            closeLabel={t("close")}
            description={t("choose")}
            data-testid="save-dialog"
            actions={
              <>
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  {t("cancel")}
                </Button>
                <Button type="submit" form="recipe-form">
                  {t("save")}
                </Button>
              </>
            }
          >
            <form
              id="recipe-form"
              className="grid gap-grid"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                void form.handleSubmit();
              }}
            >
              <form.AppField
                name="recipe"
                validators={{
                  onChange: ({ value }) => (value.trim() ? undefined : t("error")),
                }}
              >
                {(field) => <field.Input required label={t("name")} data-testid="recipe-name" />}
              </form.AppField>
              <form.AppField name="collection">
                {(field) => (
                  <field.Select
                    label={t("collection")}
                    options={collections}
                    data-testid="collection"
                  />
                )}
              </form.AppField>
            </form>
          </Modal>
          {saved && (
            <Alert variant="success" title={t("saved")}>
              {saved} · {t("preview")}
            </Alert>
          )}
        </Sample>
        <Sample name={t("tags")}>
          <div className="flex gap-2">
            <Tag>{t("vegetarian")}</Tag>
            <Tag variant="accent">{t("quick")}</Tag>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip selected={vegetarian} onClick={() => setVegetarian(!vegetarian)}>
              {t("vegetarian")}
            </Chip>
            {quick ? (
              <Chip removeLabel={t("remove")} onClick={() => setQuick(false)}>
                {t("quickMeals")}
              </Chip>
            ) : (
              <Button variant="secondary" onClick={() => setQuick(true)}>
                {t("add")}
              </Button>
            )}
          </div>
        </Sample>
        <Sample name={t("input")}>
          <Input label={t("name")} placeholder={t("placeholder")} />
          <Input label={t("invalid")} placeholder={t("placeholder")} error={t("error")} />
        </Sample>
        <Sample name={t("select")}>
          <Select
            options={collections}
            label={t("collection")}
            value={collection}
            onValueChange={setCollection}
            data-testid="preview-collection"
          />
        </Sample>
        <Sample name={t("choices")}>
          <div className="flex flex-wrap gap-grid">
            <form.Field name="starred">
              {(field) => (
                <Checkbox
                  label={t("favorite")}
                  name={field.name}
                  checked={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.checked)}
                />
              )}
            </form.Field>
            <Checkbox label={t("all")} mixed={mixed} onChange={() => setMixed(false)} />
          </div>
          <form.Field name="cooking">
            {(field) => (
              <Toggle
                label={t("cooking")}
                name={field.name}
                checked={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.checked)}
              />
            )}
          </form.Field>
        </Sample>
        <Sample name={t("radio")}>
          <form.Field name="units">
            {(field) => (
              <RadioGroup
                label={t("measurement")}
                name={field.name}
                options={units}
                value={field.state.value}
                onValueChange={field.handleChange}
                onBlur={field.handleBlur}
              />
            )}
          </form.Field>
          <form.Field name="rating">
            {(field) => (
              <Rating
                label={t("rating")}
                starLabel={(n) => t("stars", { n })}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onValueChange={field.handleChange}
              />
            )}
          </form.Field>
        </Sample>
        <Sample name={t("alert")}>
          <Alert title={t("private")}>{t("onlyYou")}</Alert>
          <Alert title={t("saved")} variant="success">
            {t("find")}
          </Alert>
          <Alert title={t("failed")} variant="error">
            {t("retry")}
          </Alert>
        </Sample>
        <Sample name={t("table")}>
          <Table
            caption={t("ingredients")}
            data-testid="ingredients"
            columns={columns}
            data={ingredients}
            getRowId={(row) => row.id}
          />
        </Sample>
        <Sample name={t("steps")}>
          <Accordion summary={t("ahead")}>{t("storage")}</Accordion>
          <Stepper current={step} steps={steps} />
          <div>
            <Button variant="secondary" onClick={() => setStep((step + 1) % steps.length)}>
              {step === steps.length - 1 ? t("restart") : t("next")}
            </Button>
          </div>
        </Sample>
        <Sample name={t("cards")}>
          <Card
            title={t("dinner")}
            actions={
              <Button variant="secondary" onClick={() => setOpen(true)}>
                {t("addRecipe")}
              </Button>
            }
          >
            <p className="text-muted">
              <span lang="en">Tomato penne</span> · <span lang="zh-Hant">番茄筆管麵</span>
            </p>
          </Card>
          <Skeleton variant="text" />
          <Skeleton variant="card" />
        </Sample>
      </div>
    </main>
  );
}
