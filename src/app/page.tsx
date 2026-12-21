"use client";

import { tv } from "tailwind-variants";
import { useChecklistQuery } from "@/domains/checklist/useChecklistQuery";
import { cn } from "@/lib/cn";

const badge = tv({
  base: "rounded-full px-3 py-1 text-xs font-medium",
  variants: {
    done: { true: "bg-emerald-100 text-emerald-900", false: "bg-stone-100 text-stone-700" },
  },
});

export default function Home() {
  const { data, isError, isFetching, refetch } = useChecklistQuery();

  return (
    <main className="mx-auto max-w-xl px-5 py-20 sm:py-32">
      <p className="font-mono text-xs tracking-widest text-emerald-800 uppercase">
        Product starter
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Launch checklist</h1>
      <section aria-label="Sample checklist" className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <output className="text-sm text-stone-600">
            {isError
              ? "Could not load checklist."
              : data
                ? `${data.completed} of ${data.tasks.length} complete`
                : "Loading…"}
          </output>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer rounded-lg bg-stone-950 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>
        <ul className="mt-4 divide-y divide-stone-100">
          {data?.tasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between gap-3 py-4">
              <span className={cn("font-medium", task.done && "text-stone-500 line-through")}>
                {task.title}
              </span>
              <span className={badge({ done: task.done })}>{task.done ? "Done" : "To do"}</span>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-4 text-sm text-stone-600">
        Read-only sample data · Not a live deployment check
      </p>
    </main>
  );
}
