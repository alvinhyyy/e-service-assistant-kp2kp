import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { ServiceCard } from "@/components/layanan/service-card";
import { SectionTitle } from "@/components/shared/section-title";
import { mainServices } from "@/data/services";

export function QuickMenuSection() {
  return (
    <section id="layanan-utama" aria-labelledby="main-services-heading">
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            id="main-services-heading"
            title="Layanan Utama"
            description="Tiga layanan mandiri yang paling sering dibutuhkan peserta PKL/Magang."
          />

          <Link
            href="/layanan"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Lihat semua layanan
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mainServices.map((service) => (
            <li key={service.id} className="h-full">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
