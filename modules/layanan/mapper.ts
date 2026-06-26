import {
  FileTextIcon,
  ReceiptIcon,
  UserCheckIcon,
  type LucideIcon,
} from "lucide-react";

import {
  SERVICE_STATUS_LABELS,
  SERVICE_STATUS_VARIANTS,
} from "@/modules/layanan/constants";
import { formatDateId } from "@/lib/date";
import type { ServiceIconName, ServiceStatus } from "@/types";

const serviceIcons: Record<ServiceIconName, LucideIcon> = {
  "file-text": FileTextIcon,
  "user-check": UserCheckIcon,
  receipt: ReceiptIcon,
};

export function getServiceIcon(iconName: ServiceIconName): LucideIcon {
  return serviceIcons[iconName];
}

export function getServiceStatusLabel(status: ServiceStatus): string {
  return SERVICE_STATUS_LABELS[status];
}

export function getServiceStatusVariant(
  status: ServiceStatus,
): "default" | "secondary" | "outline" {
  return SERVICE_STATUS_VARIANTS[status];
}

export function formatServiceUpdatedAt(updatedAt: string): string {
  return formatDateId(updatedAt);
}
