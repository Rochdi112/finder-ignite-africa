import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { CheckCircle2, Target, Eye, Heart, Award } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Finder Electronic Morocco" },
      { name: "description", content: "25+ years engineering certified fire detection and security systems for Morocco's most critical buildings." },
      { property: "og:title", content: "About Finder Electronic Morocco" },
      { property: "og:description", content: "Our mission, expertise and certifications." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Target, title: "Mission", desc: "Deliver certified, intelligent safety systems that protect people, assets and operations across Morocco and Africa." },
  { icon: Eye, title: "Vision", desc: "Become the leading fire detection and security technology partner for modern buildings throughout the continent." },
  { icon: Heart, title: "Values", desc: "Integrity, engineering excellence, customer obsession and lifelong learning." },
];

const timeline = [
  { y: "1999", t: "Founded in Casablanca", d: "Finder Electronic Morocco established to bring certified fire detection technology to the local market." },
  { y: "2008", t: "Nationwide expansion", d: "Field operations extended to all major Moroccan cities with dedicated technical teams." },
  { y: "2015", t: "Strategic partnerships", d: "Authorized distributor agreements with leading European and global safety brands." },
  { y: "2020", t: "Smart safety era", d: "Launched cloud monitoring, mobile alerting and IoT-integrated safety platforms." },
  { y: "2026", t: "African expansion", d: "Scaling certified solutions and engineering services across West and North Africa." },
];

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Engineering safety for Morocco's most critical buildings."
        subtitle="For over two decades, Finder Electronic Morocco has designed, supplied and maintained the systems that protect lives and businesses every day."
      />

      <section className="py-24">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border p-8 bg-card hover-lift">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-navy">{title}</h3>
              <p className="mt-3 text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-finder-red">Our Journey</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-navy">A timeline of trusted growth.</h2>
          </div>
          <ol className="mt-14 relative border-l-2 border-border ml-3 space-y-10">
            {timeline.map((e) => (
              <li key={e.y} className="pl-8 relative">
                <span className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-finder-red ring-4 ring-background" />
                <div className="text-sm font-semibold text-finder-red">{e.y}</div>
                <h3 className="mt-1 text-xl font-semibold text-navy">{e.t}</h3>
                <p className="mt-2 text-muted-foreground max-w-2xl">{e.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <div className="rounded-3xl bg-navy-gradient text-white p-10 md:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Certifications</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Compliance you can audit.</h2>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {["ISO 9001", "EN 54", "UL Listed", "CE Approved", "NFPA", "APSAD", "ATEX", "IECEx"].map((c) => (
                <div key={c} className="glass rounded-xl p-5 flex items-center gap-3">
                  <Award className="h-5 w-5 text-finder-red" />
                  <span className="font-semibold">{c}</span>
                </div>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2 text-white/85">
              {[
                "Authorized distributor of leading European safety brands",
                "Certified design, installation & commissioning teams",
                "Lifecycle maintenance & 24/7 support contracts",
                "In-house training & technical documentation",
              ].map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-finder-red shrink-0" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
