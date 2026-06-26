import { SiteContainer } from "@/components/shared/site-container";
import { siteConfig } from "@/data/site-config";

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40">
      <SiteContainer className="py-8">
        <div className="flex flex-col gap-4 text-sm text-muted-foreground">
          <div className="space-y-1">
            <p className="font-medium text-foreground">{siteConfig.name}</p>
            <p>{siteConfig.institution}</p>
            <p>
              Portal panduan digital untuk peserta PKL/Magang di{" "}
              {siteConfig.location}.
            </p>
          </div>

          <p className="text-caption leading-relaxed">
            Portal ini disediakan sebagai panduan layanan mandiri dan bukan
            pengganti sistem resmi Coretax DJP.
          </p>

          <p className="text-caption">
            &copy; {currentYear} {siteConfig.institution}
          </p>
        </div>
      </SiteContainer>
    </footer>
  );
}
