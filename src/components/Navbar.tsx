import { useEffect, useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { navLinks } from '@/data/content';
import { useRipple } from '@/hooks/useRipple';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ripple = useRipple();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-teal-100/70 bg-white/80 py-2.5 shadow-soft backdrop-blur-xl'
          : 'border-b border-transparent py-4'
      }`}
    >
      <nav className="container-px flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2.5" aria-label="Smile Care Dental Clinic home">
          <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-teal-blue shadow-glow transition-transform duration-300 group-hover:scale-105">
            <SmileLogo className="h-6 w-6 text-white" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-ink-900">Smile Care</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-600">Dental Clinic</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition-colors duration-300 hover:text-teal-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+918955377472"
            className="hidden items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-4 py-2 text-sm font-semibold text-teal-700 backdrop-blur transition-all hover:border-teal-400 hover:bg-white sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            +91 89553 77472
          </a>
          <a
            href="#book"
            onClick={ripple}
            className="btn-gradient hidden sm:inline-flex"
          >
            <Calendar className="h-4 w-4" />
            Book Appointment
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-teal-100 bg-white/80 text-ink-700 backdrop-blur lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        } transition-opacity duration-300`}
      >
        <div className="container-px mt-3">
          <div className="glass rounded-3xl p-4 shadow-card">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-ink-700 transition-colors hover:bg-teal-50 hover:text-teal-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href="tel:+918955377472" className="btn-ghost w-full">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href="#book" onClick={() => setOpen(false)} className="btn-gradient w-full">
                <Calendar className="h-4 w-4" /> Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function SmileLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 4c-2 0-2.8 1-4.4 1S5 5 5 8c0 2.4.8 4 1.4 6.6.4 1.6.8 2.6 1.8 2.6.8 0 1-1 1.3-2.1.2-1 .5-1.9 1.1-1.9s.9.9 1.1 1.9c.3 1.1.5 2.1 1.3 2.1 1 0 1.4-1 1.8-2.6C16.2 12 17 10.4 17 8c0-3-1.4-3-2.6-3S14 4 12 4z"
        fill="currentColor"
      />
    </svg>
  );
}
