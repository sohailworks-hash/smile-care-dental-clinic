import { ArrowRight, Tag } from 'lucide-react';
import { offers } from '@/data/content';

export default function SpecialOffers() {
  return (
    <section id="offers" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">
            <Tag className="h-3.5 w-3.5" /> Special Offers
          </span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Premium care that is <span className="text-gradient">genuinely affordable</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            We believe great dentistry should be within every family’s reach. Explore our current
            offers and ongoing care plans.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer, i) => (
            <article
              key={offer.title}
              className="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-7 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 80}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-sky-200/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <span className="inline-flex w-fit items-center rounded-full bg-gradient-teal-blue px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow">
                {offer.tag}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{offer.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{offer.description}</p>
              <a
                href="#book"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
              >
                Claim this offer
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
