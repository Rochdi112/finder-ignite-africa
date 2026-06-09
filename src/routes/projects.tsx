import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Case Studies — Finder Electronic Morocco" },
      { name: "description", content: "Selected fire detection and security projects delivered by Finder Electronic across Morocco." },
      { property: "og:title", content: "Projects & Case Studies" },
      { property: "og:description", content: "Portfolio of certified installations across Morocco." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

const projects = [
  { name: "Marina Business Tower", loc: "Casablanca", ind: "Commercial", sys: "Addressable Fire Alarm + Voice Evacuation", res: "Full EN 54 compliance, 4 loops, 1,200 devices." },
  { name: "Atlas Medical Center", loc: "Rabat", ind: "Healthcare", sys: "Aspirating Smoke Detection + Emergency Lighting", res: "VESDA in critical wards, central monitoring." },
  { name: "Royal Palms Resort", loc: "Marrakech", ind: "Hospitality", sys: "Wireless Fire Alarm + Cloud Monitoring", res: "Zero-disruption installation across 320 rooms." },
  { name: "AfriCloud Data Center", loc: "Tangier", ind: "Data Center", sys: "Clean Agent Suppression + Remote Monitoring", res: "99.999% uptime safeguarded; full audit pass." },
  { name: "Phosphate Industrial Site", loc: "Khouribga", ind: "Industrial", sys: "ATEX Gas Detection + Suppression", res: "Hazardous zone certified, 24/7 supervision." },
  { name: "Mohammed V Airport — Terminal Upgrade", loc: "Casablanca", ind: "Transport", sys: "Integrated Fire + Security Platform", res: "Multi-zone integration with BMS." },
];

function Projects() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Projects"
        title="Selected installations across Morocco."
        subtitle="A portfolio of certified deployments protecting critical buildings, infrastructure and industry."
      />
      <section className="py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} className="rounded-2xl border border-border bg-card p-8 hover-lift">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-finder-red">
                <MapPin className="h-3.5 w-3.5" /> {p.loc} · {p.ind}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-navy">{p.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground"><span className="font-semibold text-foreground">Systems:</span> {p.sys}</p>
              <p className="mt-2 text-sm text-muted-foreground"><span className="font-semibold text-foreground">Outcome:</span> {p.res}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
