import { technologies } from '@/data/content';

export default function Technology() {
  return (
    <section id="technology" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Advanced Technology</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Precision dentistry powered by <span className="text-gradient">modern technology</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            We invest in the latest dental technology so your treatment is faster, safer, more
            accurate and — above all — more comfortable.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, i) => (
            <article
              key={tech.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-7 text-center shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 80}
            >
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-teal-100 to-sky-100 text-teal-700 transition-all duration-500 group-hover:scale-110 group-hover:from-teal-500 group-hover:to-sky-500 group-hover:text-white">
                <tech.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-ink-900">{tech.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{tech.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
