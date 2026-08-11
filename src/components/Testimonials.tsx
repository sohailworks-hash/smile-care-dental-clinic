import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const count = testimonials.length;
  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => window.clearInterval(t);
  }, [paused, count]);

  return (
    <section id="reviews" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Patient Reviews</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Real stories from <span className="text-gradient">happy smiles</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Over fifteen thousand patients have trusted us with their care. Here is what a few of
            them have to say.
          </p>
        </div>

        <div
          className="reveal relative mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full shrink-0 px-1 sm:px-4">
                  <div className="mx-auto max-w-3xl">
                    <div className="relative rounded-3xl border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur-xl sm:p-10">
                      <Quote className="absolute right-6 top-6 h-10 w-10 text-teal-100" />
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mt-5 text-base leading-relaxed text-ink-800 sm:text-lg">
                        “{t.text}”
                      </p>
                      <div className="mt-6 flex items-center gap-4">
                        <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-teal-blue font-display text-sm font-bold text-white">
                          {t.initials}
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-ink-900">{t.name}</p>
                          <p className="text-xs text-ink-500">{t.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-teal-200 bg-white/70 text-teal-700 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:bg-white"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-7 bg-gradient-teal-blue' : 'w-2 bg-teal-200 hover:bg-teal-300'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-teal-200 bg-white/70 text-teal-700 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:bg-white"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
