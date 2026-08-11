import { ArrowRight } from 'lucide-react';
import { services } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Treatments & Services</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Comprehensive care for <span className="text-gradient">every smile</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            From routine checkups to complete smile makeovers, our specialists deliver precise,
            painless treatment using the latest dental technology.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <article
              key={service.name}
              className="reveal group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 70}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-ink-900/10 to-transparent" />
                <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl border border-white/40 bg-white/30 text-white backdrop-blur-md">
                  <service.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-base font-bold text-ink-900">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{service.description}</p>
                <a
                  href="#book"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
                >
                  Book this treatment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
