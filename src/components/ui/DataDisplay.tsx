"use client";

import React, { useMemo, useState } from "react";
import { Icon } from "./Icon";
import { Badge } from "./Badge";
import { EmptyState } from "./Feedback";
import { cn } from "@/lib/cn";

export interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "success" | "warning" | "error" | "neutral";
  icon?: string;
  helper?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "success",
  icon,
  helper,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg bg-surface-container-low p-5 flex flex-col justify-between gap-3 transition-colors duration-150 hover:bg-surface-container",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="md-label-medium text-on-surface-variant">{label}</span>
        {icon && (
          <span className="h-8 w-8 rounded-full bg-surface-container-high text-primary inline-flex items-center justify-center">
            <Icon name={icon} size="sm" />
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="md-headline-medium font-mono tabular-nums text-on-surface">
          {value}
        </span>
        {delta && <Badge tone={deltaTone}>{delta}</Badge>}
      </div>
      {helper && (
        <p className="md-body-small text-on-surface-variant">{helper}</p>
      )}
    </div>
  );
}

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  mono?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  columns: DataTableColumn<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  onRowClick,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your filters or search criteria.",
  className,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      if (av === bv) return 0;
      const cmp = String(av).localeCompare(String(bv), undefined, {
        numeric: true,
      });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir]);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  if (rows.length === 0) {
    return (
      <EmptyState
        icon="table_rows"
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-lg bg-surface border border-outline-variant/60 overflow-hidden",
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 md-label-medium text-on-surface-variant whitespace-nowrap",
                    col.align === "right" && "text-right"
                  )}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className={cn(
                        "inline-flex items-center gap-1 hover:text-on-surface transition-colors cursor-pointer",
                        col.align === "right" && "flex-row-reverse"
                      )}
                    >
                      <span>{col.header}</span>
                      <Icon
                        name={
                          sortKey === col.key
                            ? sortDir === "asc"
                              ? "arrow_upward"
                              : "arrow_downward"
                            : "unfold_more"
                        }
                        size="xs"
                      />
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/40">
            {sortedRows.map((row) => (
              <tr
                key={row.id}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "transition-colors duration-100",
                  onRowClick && "cursor-pointer hover:bg-surface-container-low"
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 py-3.5 md-body-medium text-on-surface whitespace-nowrap",
                      col.align === "right" && "text-right",
                      col.mono && "font-mono tabular-nums text-xs"
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
