import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getServiceIcon,
  getServiceStatusLabel,
  getServiceStatusVariant,
} from "@/modules/layanan/mapper";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/types";

type ServiceCardProps = {
  service: ServiceItem;
  className?: string;
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = getServiceIcon(service.iconName);
  const statusLabel = getServiceStatusLabel(service.status);
  const statusVariant = getServiceStatusVariant(service.status);

  return (
    <Card
      className={cn(
        "flex h-full flex-col transition-shadow hover:shadow-sm",
        className,
      )}
    >
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon aria-hidden="true" className="size-5" />
          </div>
          <Badge variant={statusVariant} className="shrink-0">
            {statusLabel}
          </Badge>
        </div>

        <div className="space-y-2">
          <CardTitle className="text-lg">{service.title}</CardTitle>
          <CardDescription className="line-clamp-3">
            {service.shortDescription}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1" />

      <CardFooter className="border-t-0 bg-transparent pt-0">
        <Button
          asChild
          variant="outline"
          className="w-full justify-between"
        >
          <Link href={service.href}>
            Buka panduan
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
