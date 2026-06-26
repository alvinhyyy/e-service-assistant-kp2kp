"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import type { ServiceRequirement } from "@/types";

type ServiceChecklistProps = {
  requirements: ServiceRequirement[];
  className?: string;
};

export function ServiceChecklist({
  requirements,
  className,
}: ServiceChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  function toggleItem(id: string) {
    setCheckedItems((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <h2 className="text-lg font-medium text-foreground">
          Checklist Persiapan
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Centang item yang sudah disiapkan. Checklist hanya tersimpan sementara
          di browser.
        </p>
      </div>

      <ul className="space-y-3">
        {requirements.map((requirement) => {
          const inputId = `requirement-${requirement.id}`;

          return (
            <li
              key={requirement.id}
              className="rounded-lg border border-border bg-card p-3"
            >
              <div className="flex items-start gap-3">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={Boolean(checkedItems[requirement.id])}
                  onChange={() => toggleItem(requirement.id)}
                  className="mt-1 size-4 shrink-0 rounded border-input text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                />
                <label htmlFor={inputId} className="min-w-0 cursor-pointer">
                  <span className="block text-sm font-medium text-foreground">
                    {requirement.title}
                  </span>
                  {requirement.description ? (
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {requirement.description}
                    </span>
                  ) : null}
                </label>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
