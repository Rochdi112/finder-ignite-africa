import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-navy-gradient text-white">
      <div className="container-x py-20 md:py-28 max-w-4xl">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
