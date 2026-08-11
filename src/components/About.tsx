import { CheckCircle2, Eye, HeartHandshake, Target } from 'lucide-react';

const points = [
  'Single-sitting painless root canal treatment',
  'Hospital-grade sterilisation for every patient',
  'Transparent pricing with no hidden charges',
  'Gentle, fear-free care for children and anxious adults',
];

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To make world-class, painless dentistry accessible to every family in Sawai Madhopur and beyond — delivered with honesty, warmth and clinical excellence.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be Rajasthan’s most trusted dental home, where advanced technology meets genuine human care and every patient leaves with a healthier, happier smile.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Commitment',
    text: 'Patient-first always. We listen, we explain, we never rush — and we promise treatment that is as comfortable as it is precise.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image cluster */}
          <div className="reveal relative">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-200/50 to-sky-200/40 blur-2xl" />
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl border border-white/70 shadow-card">
                <img
                  src="https://images.pexels.com/photos/6682756/pexels-photo-6682756.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Dentist carefully examining a patient in a bright clinic"
                  className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl border border-white/70 shadow-card">
                <img
                  src="https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Smiling dentist at Smile Care Dental Clinic"
                  className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
              <div className="glass flex items-center gap-4 rounded-2xl px-6 py-4 shadow-card-hover">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-teal-blue text-white">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-2xl font-bold text-ink-900">10+ years</p>
                  <p className="text-xs text-ink-600">of trusted dental care</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="reveal" data-reveal-delay="120">
            <span className="section-eyebrow mb-5">
              <HeartHandshake className="h-3.5 w-3.5" /> About Smile Care
            </span>
            <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
              A dental home built around <span className="text-gradient">your comfort</span>.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-700">
              Smile Care Dental Clinic was founded in Sawai Madhopur with one belief — that
              dentistry should never be feared. Over a decade later, we have cared for more than
              fifteen thousand patients by combining advanced technology with a genuinely
              reassuring, patient-first approach.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <span className="text-sm text-ink-700">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-teal-100 bg-white/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:bg-white"
                >
                  <pillar.icon className="h-6 w-6 text-teal-600" />
                  <h3 className="mt-3 font-display text-sm font-bold text-ink-900">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
