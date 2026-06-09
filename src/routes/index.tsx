import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ShieldCheck, Flame, Wind, Lightbulb, Cloud, Cpu,
  Building2, Hospital, Hotel, ShoppingBag, Server, Factory,
  CheckCircle2, Award, Headphones, Download
} from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import hero from "@/assets/hero-building.jpg";
import panel from "@/assets/panel.jpg";
import datacenter from "@/assets/datacenter.jpg";
import engineer from "@/assets/engineer.jpg";
import detector from "@/assets/detector.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Finder Electronic Morocco — Fire Detection & Security Systems" },
      { name: "description", content: "Advanced fire detection, alarm, gas detection and security engineering solutions. 25+ years of certified expertise across Morocco." },
      { property: "og:title", content: "Finder Electronic Morocco" },
      { property: "og:description", content: "Advanced fire detection & security solutions for modern buildings." },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: hero, fetchpriority: "high" } as any,
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Finder Electronic Morocco",
        url: "https://finderelectronic.ma",
        description: "Advanced fire detection and security engineering solutions in Morocco.",
        areaServed: "MA",
      }),
    }],
  }),
  component: Home,
});

function useCount(target: number, duration = 1600) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.disconnect();
    }, { threshold: 0.4 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return { n, ref };
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { n, ref } = useCount(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-white">
        {n}{suffix}
      </div>
      <div className="mt-2 text-sm text-white/70 uppercase tracking-wider">{label}</div>
    </div>
  );
}

const solutions = [
  { icon: Flame, title: "Fire Alarm Systems", desc: "Conventional, addressable & wireless detection.", img: panel },
  { icon: Wind, title: "Gas Detection", desc: "Toxic gas, industrial monitoring & intrinsically safe systems.", img: detector },
  { icon: Lightbulb, title: "Emergency Lighting", desc: "Exit signs, lighting units, centrally monitored.", img: engineer },
  { icon: ShieldCheck, title: "Fire Suppression", desc: "Automatic suppression for industrial protection.", img: panel },
  { icon: Cloud, title: "Remote Monitoring", desc: "Cloud platform, mobile apps & real-time alerts.", img: datacenter },
  { icon: Cpu, title: "Smart Safety", desc: "IoT integration, AI monitoring & smart buildings.", img: datacenter },
];

const industries = [
  { icon: Building2, label: "Commercial" },
  { icon: Hospital, label: "Hospitals" },
  { icon: Hotel, label: "Hotels" },
  { icon: ShoppingBag, label: "Retail" },
  { icon: Server, label: "Data Centers" },
  { icon: Factory, label: "Industrial" },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden text-white -mt-16 md:-mt-20 pt-16 md:pt-20">
        <img
          src={hero}
          alt="Modern technology campus at dusk"
          width={1920}
          height={1280}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.18_0.08_256/0.92)] via-[oklch(0.22_0.10_256/0.78)] to-[oklch(0.18_0.08_256/0.85)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.58_0.22_27/0.18),transparent_55%)]" />

        <div className="container-x relative z-10 pt-20 pb-24 md:pt-32 md:pb-40">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-finder-red animate-pulse" />
              Certified Fire & Security Engineering · Morocco
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
              Advanced <span className="text-gradient-brand">Fire Detection</span> & Security Solutions for Modern Buildings.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
              More than 25 years of expertise delivering certified fire protection and intelligent security systems across Morocco.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-finder-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-finder-red/30 hover:brightness-110 transition"
              >
                Request a Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 rounded-md glass px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                <Download className="h-4 w-4" /> Download Product Catalog
              </a>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 glass rounded-2xl px-6 py-10">
            <Stat value={25} suffix="+" label="Years Experience" />
            <Stat value={100} suffix="%" label="Certified Products" />
            <Stat value={500} suffix="+" label="Projects Delivered" />
            <Stat value={24} suffix="/7" label="Technical Support" />
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-10 border-y border-border bg-surface">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>ISO 9001</span><span>EN 54 Certified</span><span>UL Listed</span>
          <span>CE Approved</span><span>NFPA Standards</span><span>APSAD</span>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-finder-red">Solutions</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-navy">
              Engineered safety, built for every environment.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A complete portfolio of fire, gas and security technologies—designed, certified and serviced by Finder.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map(({ icon: Icon, title, desc, img }) => (
              <Link
                key={title}
                to="/solutions"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card hover-lift"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={img} alt={title} loading="lazy" width={1280} height={896}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 top-0 aspect-[16/10] bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/10 text-navy">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-navy">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-finder-red">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 bg-surface">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-finder-red">Industries</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-navy">
                Trusted across critical sectors.
              </h2>
            </div>
            <Link to="/industries" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-finder-red">
              Explore all industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map(({ icon: Icon, label }) => (
              <div key={label} className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-background p-6 hover-lift">
                <Icon className="h-7 w-7 text-navy group-hover:text-finder-red transition" />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <img src={engineer} alt="Engineer at fire panel" loading="lazy" width={1280} height={896}
              className="rounded-2xl shadow-2xl shadow-navy/20" />
            <div className="absolute -bottom-6 -right-6 hidden md:flex glass bg-navy text-white rounded-xl p-5 w-56">
              <div>
                <div className="text-xs uppercase tracking-wider text-white/70">Response time</div>
                <div className="text-2xl font-display font-bold">&lt; 2h</div>
                <div className="text-xs text-white/70">Nationwide field support</div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-finder-red">Why Finder</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-navy">
              Engineering excellence you can trust with lives.
            </h2>
            <ul className="mt-8 space-y-5">
              {[
                { i: Award, t: "Certified Products", d: "EN 54, UL, CE & NFPA-compliant systems engineered for code-critical buildings." },
                { i: CheckCircle2, t: "Proven Track Record", d: "500+ successful installations across hospitals, hotels, data centers and industry." },
                { i: Headphones, t: "24/7 Technical Support", d: "Dedicated engineers, rapid intervention and lifecycle maintenance contracts." },
              ].map(({ i: Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-finder-red/10 text-finder-red">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-navy-gradient p-10 md:p-16 text-white">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-finder-red/30 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Protect what matters. Talk to a Finder engineer today.
              </h2>
              <p className="mt-4 text-white/80 text-lg">
                Get a tailored fire & security assessment for your building—free, no commitment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-finder-red px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110">
                  Request a Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/products" className="inline-flex items-center gap-2 rounded-md glass px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15">
                  Browse Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
