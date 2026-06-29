import { Fragment } from "react";

import { cn } from "@/lib/utils";
import type { ServiceStep } from "@/types";

type ServiceStepListProps = {
  steps: ServiceStep[];
  className?: string;
};

export function ServiceStepList({ steps, className }: ServiceStepListProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <h2 className="text-lg font-medium text-foreground">Langkah-langkah</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ikuti urutan langkah berikut saat membantu pelayanan.
        </p>
      </div>

      <ol className="space-y-4">
        {steps.map((step, index) => {
          const startsGroup =
            step.group && step.group !== steps[index - 1]?.group;

          return (
            <Fragment key={step.id}>
              {startsGroup ? (
                <li className="list-none rounded-lg border border-primary/10 bg-accent/50 px-4 py-3">
                  <p className="text-sm font-semibold text-primary">
                    {step.group}
                  </p>
                  {step.groupDescription ? (
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.groupDescription}
                    </p>
                  ) : null}
                </li>
              ) : null}
              <li className="flex gap-4 rounded-xl border border-border bg-card p-4">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {index + 1}
                </span>

                <div className="min-w-0 space-y-1">
                  <h3 className="text-base font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  {step.note ? (
                    <p className="text-caption rounded-md bg-muted px-3 py-2">
                      Catatan: {step.note}
                    </p>
                  ) : null}
                </div>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}
