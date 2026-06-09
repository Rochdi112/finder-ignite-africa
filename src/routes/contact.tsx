import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Finder Electronic Morocco" },
      { name: "description", content: "Request a free consultation, quote or technical support. Our engineers respond within 2 hours." },
      { property: "og:title", content: "Contact Finder Electronic Morocco" },
      { property: "og:description", content: "Talk to a fire & security engineer today." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Talk to a Finder engineer."
        subtitle="Tell us about your project. We'll respond with a tailored assessment within 2 hours during business days."
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-8 md:p-10">
            {sent ? (
              <div className="text-center py-16">
                <CheckCircle2 className="mx-auto h-14 w-14 text-finder-red" />
                <h2 className="mt-4 text-2xl font-semibold text-navy">Message received.</h2>
                <p className="mt-2 text-muted-foreground">A Finder engineer will reach out shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="grid gap-5 md:grid-cols-2"
              >
                <Field label="Full name" name="name" required />
                <Field label="Company" name="company" />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5">Project type</label>
                  <select className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy">
                    <option>Fire Alarm System</option>
                    <option>Gas Detection</option>
                    <option>Emergency Lighting</option>
                    <option>Fire Suppression</option>
                    <option>Remote Monitoring</option>
                    <option>Smart Building Safety</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    required rows={5}
                    className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy"
                    placeholder="Tell us about your building, project scope and timeline…"
                  />
                </div>
                <div className="md:col-span-2">
                  <button className="w-full md:w-auto inline-flex items-center justify-center rounded-md bg-finder-red px-6 py-3 text-sm font-semibold text-white hover:brightness-110">
                    Send message
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <InfoCard icon={MapPin} title="Office" lines={["Casablanca, Morocco"]} />
            <InfoCard icon={Phone} title="Phone" lines={["+212 5XX-XXXXXX", "24/7 Emergency: +212 6XX-XXXXXX"]} />
            <InfoCard icon={Mail} title="Email" lines={["contact@finderelectronic.ma"]} />
            <a
              href="https://wa.me/2120000000000"
              target="_blank" rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-navy-gradient text-white p-5 hover:brightness-110 transition"
            >
              <MessageCircle className="h-5 w-5" />
              <div>
                <div className="font-semibold">WhatsApp</div>
                <div className="text-xs text-white/70">Chat with our team</div>
              </div>
            </a>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-finder-red"> *</span>}
      </label>
      <input
        id={name} name={name} type={type} required={required}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy"
      />
    </div>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof Mail; title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 flex gap-3">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/10 text-navy shrink-0">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="font-semibold text-navy">{title}</div>
        {lines.map((l) => <div key={l} className="text-sm text-muted-foreground">{l}</div>)}
      </div>
    </div>
  );
}
