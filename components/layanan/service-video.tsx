import { PlayCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SERVICE_FALLBACK_TEXT } from "@/modules/layanan/constants";
import { cn } from "@/lib/utils";

type ServiceVideoProps = {
  videoUrl: string | null;
  title: string;
  className?: string;
};

export function ServiceVideo({ videoUrl, title, className }: ServiceVideoProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <h2 className="text-lg font-medium text-foreground">Video Tutorial</h2>

      {videoUrl ? (
        <Button asChild variant="outline" className="w-full justify-start">
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Tonton video tutorial ${title}`}
          >
            <PlayCircleIcon aria-hidden="true" className="size-4" />
            Tonton Video Tutorial
          </a>
        </Button>
      ) : (
        <p className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          {SERVICE_FALLBACK_TEXT.videoUnavailable}
        </p>
      )}
    </div>
  );
}
