import { services } from "@/data/services";
import type { ServiceItem } from "@/types";

export function getAllServices(): ServiceItem[] {
  return [...services];
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getAvailableServices(): ServiceItem[] {
  return services.filter((service) => service.status === "AVAILABLE");
}

export function getRelatedServices(
  currentSlug: string,
  limit = 2,
): ServiceItem[] {
  return services
    .filter((service) => service.slug !== currentSlug)
    .slice(0, limit);
}
