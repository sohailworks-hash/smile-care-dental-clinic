import { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronDown, Phone, Sparkles, Star } from 'lucide-react';
import { useRipple } from '@/hooks/useRipple';

export default function Hero() {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const ripple = useRipple();

  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  // Subtle mouse-movement parallax
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = layerRef.current;
      if (!el) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* Floating glow orbs */}
      <div className="pointer-events-none absolute inset-0 -z-[1]">
        <div className="absolute left-[8%] top-[18%] h-64 w-64 rounded-full bg-teal-300/40 blur-3xl animate-float-slow" />
        <div
          className="absolute right-[10%] top-[24%] h-72 w-72 rounded-full bg-sky-300/40 blur-3xl animate-float"
          style={{ animationDelay: '1.2s' }}
        />
        <div
          className="absolute bottom-[8%] left-[35%] h-56 w-56 rounded-full bg-aqua-400/30 blur-3xl animate-float-slow"
          style={{ animationDelay: '2.4s' }}
        />
      </div>

      <div className="container-px grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div
          className={`flex flex-col items-start transition-all duration-1000 ${
            loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <span className="section-eyebrow mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Painless. Modern. Patient-First.
          </span>

          <h1 className="heading-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            Your smile deserves <br className="hidden sm:block" />
            <span className="text-gradient">gentle, world-class</span> care.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
            At Smile Care Dental Clinic in Sawai Madhopur, we blend advanced technology with a
            reassuring, anxiety-free approach — so every visit feels calm, comfortable and
            completely painless.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#book" onClick={ripple} className="btn-gradient">
              <Calendar className="h-4 w-4" />
              Book Appointment
            </a>
            <a href="#services" className="btn-ghost">
              Explore Services
            </a>
          </div>

          {/* Trust row */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-ink-800">4.9 / 5 rating</span>
            </div>
            <div className="h-8 w-px bg-teal-100" />
            <div>
              <span className="font-display text-xl font-bold text-teal-700">15,000+</span>
              <span className="ml-2 text-sm text-ink-600">happy patients</span>
            </div>
            <div className="h-8 w-px bg-teal-100" />
            <div>
              <span className="font-display text-xl font-bold text-teal-700">10+ yrs</span>
              <span className="ml-2 text-sm text-ink-600">trusted care</span>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div
          ref={layerRef}
          className={`relative transition-all duration-1000 will-change-transform ${
            loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative">
            {/* Glow ring behind */}
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-200/60 via-sky-200/50 to-transparent blur-2xl" />

            {/* Main image */}
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 shadow-card-hover">
              <img
                src="https://images.pexels.com/photos/6682918/pexels-photo-6682918.jpeg?auto=compress&cs=tinysrgb&w=1100"
                alt="Bright modern dental clinic with a patient receiving gentle, painless treatment"
                className="h-[26rem] w-full object-cover sm:h-[30rem]"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/35 via-transparent to-transparent" />
            </div>

            {/* Floating glass card — rating */}
            <div className="absolute -left-4 top-8 animate-float sm:-left-8">
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-sm font-bold text-ink-900">Top Rated</p>
                  <p className="text-xs text-ink-600">in Sawai Madhopur</p>
                </div>
              </div>
            </div>

            {/* Floating glass card — painless */}
            <div
              className="absolute -right-3 bottom-10 animate-float sm:-right-7"
              style={{ animationDelay: '1.4s' }}
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100">
                  <Sparkles className="h-5 w-5 text-teal-600" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-sm font-bold text-ink-900">100% Painless</p>
                  <p className="text-xs text-ink-600">treatment promise</p>
                </div>
              </div>
            </div>

            {/* Floating glass card — call */}
            <div
              className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 animate-float sm:block"
              style={{ animationDelay: '0.8s' }}
            >
              <a
                href="tel:+918955377472"
                className="glass flex items-center gap-3 rounded-full px-5 py-3 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-teal-blue">
                  <Phone className="h-4 w-4 text-white" />
                </span>
                <span className="text-sm font-semibold text-ink-900">Call for emergency</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-teal-600 transition-colors hover:text-teal-700 sm:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <span className="grid h-9 w-6 place-items-start rounded-full border-2 border-teal-300 p-1">
          <span className="h-2 w-2 animate-scroll-dot rounded-full bg-teal-500" />
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
