import { SearchBar } from "@/components/search/search-bar";
import { SectionTitle } from "@/components/shared/section-title";

export function QuickSearchSection() {
  return (
    <section id="cari-panduan" aria-labelledby="quick-search-heading">
      <div className="space-y-6 rounded-xl border border-primary/10 bg-card p-5 shadow-sm sm:p-6">
        <SectionTitle
          id="quick-search-heading"
          title="Cari Panduan Cepat"
          description="Ketik kata kunci seperti NPWP, aktivasi, billing, atau kendala umum untuk menemukan panduan yang relevan."
        />

        <SearchBar id="home-search-query" />

        <p className="text-caption">
          Contoh pencarian: NPWP, Aktivasi, Billing, Email tidak masuk, Lupa
          password
        </p>
      </div>
    </section>
  );
}
