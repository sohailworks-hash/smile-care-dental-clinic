import { whyCards } from '@/data/content';

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Why Choose Us</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Six reasons families across <span className="text-gradient">Sawai Madhopur trust us</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Every detail of our clinic is designed to reduce anxiety and build confidence — from
            the moment you walk in to the moment you smile again.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card, i) => (
            <article
              key={card.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-7 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 90}
            >
              {/* Glow on hover */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-300/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-teal-blue text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <card.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
