import { useState } from 'react';
import { Check } from 'lucide-react';
import { serviceMenu } from '@/data/content';

export default function ServiceMenu() {
  const [active, setActive] = useState(serviceMenu[0].id);
  const current = serviceMenu.find((c) => c.id === active) ?? serviceMenu[0];

  return (
    <section id="service-menu" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Full Service Menu</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Every treatment, <span className="text-gradient">clearly organised</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Browse our complete range of dental services by category. Whatever you need, our team
            will guide you to the right treatment with honest, expert advice.
          </p>
        </div>

        {/* Tabs */}
        <div className="reveal mt-12">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {serviceMenu.map((cat) => {
              const isActive = cat.id === active;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-teal-blue text-white shadow-glow'
                      : 'border border-teal-100 bg-white/70 text-ink-700 backdrop-blur hover:border-teal-300 hover:text-teal-700'
                  }`}
                >
                  <cat.icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div key={current.id} className="reveal mt-10 animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {current.items.map((item, i) => (
              <article
                key={item.name}
                className="group rounded-2xl border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-teal-300 hover:shadow-card"
                style={{ animation: 'fade-up 0.5s cubic-bezier(0.16,1,0.3,1) forwards', animationDelay: `${i * 70}ms`, opacity: 0 }}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700 transition-colors group-hover:bg-gradient-teal-blue group-hover:text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
