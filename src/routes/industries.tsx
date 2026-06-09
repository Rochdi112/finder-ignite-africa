import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Building2, Hospital, Hotel, ShoppingBag, Server, Factory, Warehouse, Plane, Landmark, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — Finder Electronic Morocco" },
      { name: "description", content: "Tailored fire detection and security solutions for commercial, healthcare, hospitality, industrial, data centers, airports and more." },
      { property: "og:title", content: "Industries we serve" },
      { property: "og:description", content: "Sector-specific safety engineering across Morocco." },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: Industries,
});

const items = [
  { icon: Building2, t: "Commercial Buildings", d: "Smart, code-compliant protection for offices and mixed-use towers." },
  { icon: Hospital, t: "Hospitals", d: "High-sensitivity detection for life-critical healthcare environments." },
  { icon: Hotel, t: "Hotels", d: "Discreet, guest-friendly safety integrated with building management." },
  { icon: ShoppingBag, t: "Shopping Centers", d: "Large-area detection with zoned evacuation and voice alarm." },
  { icon: Server, t: "Data Centers", d: "VESDA, clean-agent suppression and 24/7 cloud monitoring." },
  { icon: Factory, t: "Manufacturing", d: "ATEX/IECEx gas detection and industrial suppression systems." },
  { icon: Warehouse, t: "Warehouses", d: "High-bay aspirating detection for logistics and cold-chain." },
  { icon: Plane, t: "Airports", d: "Complex multi-zone systems integrated with security infrastructure." },
  { icon: Landmark, t: "Government", d: "Hardened, certified safety for institutional facilities." },
  { icon: GraduationCap, t: "Education", d: "Reliable protection for schools, universities and campuses." },
];

function Industries() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Industries"
        title="Sector-specific safety, engineered to fit."
        subtitle="Every industry has unique risks and code requirements. We design, supply and maintain solutions tuned to your environment."
      />
      <section className="py-24">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-8 hover-lift">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-finder-red/10 text-finder-red">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-navy">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
