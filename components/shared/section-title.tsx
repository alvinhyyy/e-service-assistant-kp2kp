import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  description?: string;
  className?: string;
  id?: string;
};

export function SectionTitle({
  title,
  description,
  className,
  id,
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-foreground"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
