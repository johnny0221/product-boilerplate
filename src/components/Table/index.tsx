"use client";

import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { panel } from "../panel";

export function Table<T>({
  columns,
  data,
  caption,
  empty,
  getRowId,
  className,
  ...props
}: ComponentProps<"table"> & {
  columns: ColumnDef<T>[];
  data: T[];
  caption: string;
  empty?: ReactNode;
  getRowId?: (row: T, index: number) => string;
}) {
  // oxlint-disable-next-line react/incompatible-library -- Keep TanStack's mutable instance within this render.
  const table = useReactTable({ data, columns, getRowId, getCoreRowModel: getCoreRowModel() });
  return (
    <div className={cn(panel, "overflow-x-auto p-3")}>
      <table
        {...props}
        className={cn(
          "w-full text-start text-sm [&_:is(th,td)]:p-2 [&_:is(th,td)]:text-start [&_tr]:h-10",
          className,
        )}
      >
        <caption className="sr-only">{caption}</caption>
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th
                  className="font-extrabold"
                  scope={header.colSpan > 1 ? "colgroup" : "col"}
                  key={header.id}
                  colSpan={header.colSpan}
                >
                  {!header.isPlaceholder &&
                    flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-divider border-t border-divider">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} data-row-id={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
          {!data.length && empty && (
            <tr>
              <td colSpan={table.getVisibleLeafColumns().length}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
