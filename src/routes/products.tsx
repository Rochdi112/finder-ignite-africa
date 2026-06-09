import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Search, FileDown } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Finder Electronic Morocco" },
      { name: "description", content: "Browse the Finder product catalog: conventional, addressable, gas detection, emergency lighting, and remote monitoring." },
      { property: "og:title", content: "Product Catalog" },
      { property: "og:description", content: "Certified fire and security products available in Morocco." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

const CATEGORIES = [
  "All", "100 Series Conventional", "200 Series Addressable", "500 Series Conventional",
  "1224 Gas Detection", "XT Series", "Emergency Lighting", "Remote Monitoring",
];

const products = [
  { code: "F100-CP", name: "100 Series Conventional Panel", category: "100 Series Conventional", desc: "Compact 2-8 zone conventional fire alarm control panel." },
  { code: "F200-AP", name: "200 Series Addressable Panel", category: "200 Series Addressable", desc: "Modular intelligent panel supporting up to 4 loops." },
  { code: "F500-CP", name: "500 Series Conventional Panel", category: "500 Series Conventional", desc: "Mid-range panel for medium-sized installations." },
  { code: "G1224-T", name: "1224 Toxic Gas Detector", category: "1224 Gas Detection", desc: "Industrial toxic gas detector with intrinsically safe option." },
  { code: "XT-MX", name: "XT Series Multi-Sensor", category: "XT Series", desc: "Combined heat & smoke detection with addressable comms." },
  { code: "EL-EXIT", name: "LED Emergency Exit Sign", category: "Emergency Lighting", desc: "Maintained / non-maintained EN 1838-compliant exit sign." },
  { code: "EL-LU3", name: "Emergency Lighting Unit 3H", category: "Emergency Lighting", desc: "Self-contained luminaire with 3-hour autonomy." },
  { code: "RM-CLOUD", name: "Cloud Monitoring Gateway", category: "Remote Monitoring", desc: "Secure cellular gateway for cloud-based alarm reporting." },
  { code: "AD-SMK", name: "Addressable Smoke Detector", category: "200 Series Addressable", desc: "Optical smoke sensor with drift compensation." },
];

function Products() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((p) =>
      (cat === "All" || p.category === cat) &&
      (q === "" || (p.name + p.code + p.desc).toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, cat]);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Products"
        title="The Finder product catalog."
        subtitle="Search across panels, detectors, gas monitoring, emergency lighting and remote monitoring devices."
      />

      <section className="py-12 border-b border-border bg-surface">
        <div className="container-x flex flex-col md:flex-row gap-4 md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, codes, descriptions…"
              className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  cat === c ? "bg-navy text-white border-navy" : "border-border text-foreground hover:border-navy"
                }`}
              >{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.code} className="rounded-2xl border border-border bg-card p-6 hover-lift">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-finder-red">{p.category}</div>
              <h3 className="mt-2 text-lg font-semibold text-navy">{p.name}</h3>
              <div className="mt-1 text-xs text-muted-foreground">Ref. {p.code}</div>
              <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
              <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-finder-red">
                <FileDown className="h-4 w-4" /> Technical data sheet
              </button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="md:col-span-3 text-center py-16 text-muted-foreground">No products match your search.</div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
