import { Award, GraduationCap, Stethoscope } from 'lucide-react';
import { doctors } from '@/data/content';

export default function Doctors() {
  return (
    <section id="doctors" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Meet Our Specialists</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Experienced hands you can <span className="text-gradient">trust completely</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Our team of qualified BDS & MDS specialists brings together decades of combined
            experience and a shared commitment to gentle, honest care.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {doctors.map((doc, i) => (
            <article
              key={doc.name}
              className="reveal group overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 110}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-teal-700 backdrop-blur">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {doc.specialization}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink-900">{doc.name}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {doc.qualifications}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                    {doc.experience}
                  </span>
                </div>

                <div className="mt-4 border-t border-teal-50 pt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Awards & Recognition
                  </p>
                  <ul className="space-y-1.5">
                    {doc.awards.map((award) => (
                      <li key={award} className="flex items-start gap-2 text-xs text-ink-600">
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
