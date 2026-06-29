import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { ServiceIssue } from "@/types";

type ServiceCommonIssuesProps = {
  issues: ServiceIssue[];
  className?: string;
};

export function ServiceCommonIssues({
  issues,
  className,
}: ServiceCommonIssuesProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <h2 className="text-lg font-medium text-foreground">Kendala Umum</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Solusi umum untuk masalah yang sering muncul. Konfirmasikan dengan
          petugas jika kendala belum teratasi.
        </p>
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full rounded-xl border border-primary/10 bg-card px-4 shadow-sm"
      >
        {issues.map((issue) => (
          <AccordionItem key={issue.id} value={issue.id}>
            <AccordionTrigger className="text-left text-base hover:no-underline">
              {issue.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {issue.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
