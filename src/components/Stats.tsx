import { useEffect, useRef, useState } from 'react';
import { stats } from '@/data/content';

function useCountUp(target: number, decimals = 0, durationMs = 1800) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  const display =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN');
  return { ref, display };
}

export default function Stats() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="container-px">
        <div className="reveal overflow-hidden rounded-[2.5rem] border border-white/70 bg-gradient-to-br from-teal-50/80 via-white to-sky-50/80 p-8 shadow-card backdrop-blur-xl sm:p-12">
          <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((stat, i) => (
              <StatItem key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, index }: { stat: (typeof stats)[number]; index: number }) {
  const { ref, display } = useCountUp(stat.value, stat.decimals ?? 0);
  return (
    <div
      className="reveal text-center"
      data-reveal-delay={index * 80}
    >
      <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
        <span ref={ref}>{display}</span>
        <span>{stat.suffix}</span>
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-600 sm:text-sm">
        {stat.label}
      </p>
    </div>
  );
}
