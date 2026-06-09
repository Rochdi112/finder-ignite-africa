import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Flame, Wind, Lightbulb, ShieldCheck, Cloud, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Fire Detection, Gas & Security | Finder Electronic Morocco" },
      { name: "description", content: "Complete portfolio of fire alarm, gas detection, emergency lighting, suppression, remote monitoring and smart safety systems." },
      { property: "og:title", content: "Solutions — Finder Electronic Morocco" },
      { property: "og:description", content: "Certified fire and security solutions engineered for any environment." },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: Solutions,
});

const groups = [
  {
    icon: Flame, title: "Fire Alarm Systems",
    items: ["Conventional Fire Alarm Systems", "Addressable Fire Alarm Systems", "Wireless Fire Alarm Systems"],
  },
  {
    icon: Wind, title: "Gas Detection Systems",
    items: ["Toxic Gas Detection", "Industrial Gas Monitoring", "Intrinsically Safe Systems"],
  },
  {
    icon: Lightbulb, title: "Emergency Lighting",
    items: ["Emergency Exit Signs", "Emergency Lighting Units", "Central Monitoring"],
  },
  {
    icon: ShieldCheck, title: "Fire Suppression",
    items: ["Automatic Suppression Systems", "Industrial Protection", "Clean Agent Systems"],
  },
  {
    icon: Cloud, title: "Remote Monitoring",
    items: ["Cloud Monitoring", "Mobile Applications", "Real-time Alerts"],
  },
  {
    icon: Cpu, title: "Smart Safety Systems",
    items: ["IoT Integration", "AI Monitoring", "Smart Buildings"],
  },
];

function Solutions() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Solutions"
        title="A complete portfolio of certified safety technologies."
        subtitle="From conventional fire alarms to AI-driven smart building safety, Finder engineers solutions for every code-critical environment."
      />

      <section className="py-24">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ icon: Icon, title, items }) => (
            <div key={title} className="group rounded-2xl border border-border bg-card p-8 hover-lift">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10 text-navy group-hover:bg-finder-red group-hover:text-white transition">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-navy">{title}</h3>
              <ul className="mt-4 space-y-2">
                {items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-finder-red shrink-0" /> {it}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-finder-red">
                Request information <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {[
            { t: "Features", d: "Engineered specs aligned with EN 54, NFPA and local Moroccan codes." },
            { t: "Benefits", d: "Reduced downtime, lower insurance risk, and audit-ready compliance." },
            { t: "Support", d: "Design, commissioning, training and 24/7 maintenance contracts." },
          ].map((b) => (
            <div key={b.t}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-finder-red">{b.t}</div>
              <p className="mt-3 text-lg text-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
