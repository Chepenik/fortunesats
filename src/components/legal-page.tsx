import type { ReactNode } from "react";
import { LegalLinks } from "@/components/legal-links";
import { serializeJsonLd } from "@/lib/og";

/** Shared layout for the plain-text terms and privacy pages. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Fortune Sats", item: "https://fortunesats.com" },
      { "@type": "ListItem", position: 2, name: title, item: `https://fortunesats.com${path}` },
    ],
  };

  return (
    <main className="flex-1 px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <div className="mx-auto w-full max-w-xl space-y-10">
        <header className="space-y-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="text-sm text-foreground/60">Last updated {updated}</p>
          <p className="text-[15px] leading-relaxed text-foreground/80">{intro}</p>
        </header>
        {children}
        <footer className="border-t border-gold/10 pt-6">
          <LegalLinks />
        </footer>
      </div>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 text-[15px] leading-relaxed text-foreground/80 [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:space-y-2">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}
