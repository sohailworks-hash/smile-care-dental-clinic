import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Sparkles, Youtube } from 'lucide-react';
import { navLinks } from '@/data/content';
import { services } from '@/data/content';

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Mail, href: 'mailto:care@smilecaredental.in', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-teal-100 bg-white/70 backdrop-blur-xl">
      <div className="container-px py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-teal-blue shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <div className="leading-none">
                <p className="font-display text-base font-bold text-ink-900">Smile Care</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-600">
                  Dental Clinic
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-600">
              Painless, patient-first dentistry in Sawai Madhopur, Rajasthan. Caring for smiles
              with advanced technology and genuine warmth for over a decade.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-teal-100 bg-white/70 text-teal-700 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:text-teal-800"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-600 transition-colors hover:text-teal-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 8).map((s) => (
                <li key={s.name}>
                  <a
                    href="#services"
                    className="text-sm text-ink-600 transition-colors hover:text-teal-700"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ink-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                Main Market, Sawai Madhopur, Rajasthan 322001, India
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-teal-600" />
                <a href="tel:+918955377472" className="transition-colors hover:text-teal-700">
                  +91 89553 77472
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-teal-600" />
                <a href="mailto:care@smilecaredental.in" className="transition-colors hover:text-teal-700">
                  care@smilecaredental.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  Mon – Sat: 9:00 AM – 8:00 PM
                  <br />
                  Sun: 10:00 AM – 2:00 PM (Emergency)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-teal-100 bg-gradient-to-r from-teal-50/60 to-sky-50/60">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ink-600">
            © {new Date().getFullYear()} Smile Care Dental Clinic. All rights reserved.
          </p>
          <p className="text-xs text-ink-500">
            Painless dentistry · Sawai Madhopur, Rajasthan · Crafted with care
          </p>
        </div>
      </div>
    </footer>
  );
}
