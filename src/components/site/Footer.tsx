import { Link } from "@tanstack/react-router";
import { Flame, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-white mt-24">
      <div className="container-x py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 backdrop-blur">
              <Flame className="h-5 w-5" />
            </span>
            <span className="font-display font-bold">FINDER ELECTRONIC</span>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Advanced fire detection and security engineering solutions trusted across Morocco for 25+ years.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Solutions</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link to="/solutions" className="hover:text-white">Fire Alarm Systems</Link></li>
            <li><Link to="/solutions" className="hover:text-white">Gas Detection</Link></li>
            <li><Link to="/solutions" className="hover:text-white">Emergency Lighting</Link></li>
            <li><Link to="/solutions" className="hover:text-white">Fire Suppression</Link></li>
            <li><Link to="/solutions" className="hover:text-white">Remote Monitoring</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/industries" className="hover:text-white">Industries</Link></li>
            <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /> Casablanca, Morocco</li>
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /> +212 5XX-XXXXXX</li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /> contact@finderelectronic.ma</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Finder Electronic Morocco. All rights reserved.</p>
          <p>Advanced Fire Detection & Security Engineering Solutions</p>
        </div>
      </div>
    </footer>
  );
}
