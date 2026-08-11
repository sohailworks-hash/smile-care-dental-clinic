import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

const whatsappLink = 'https://wa.me/918955377472?text=Hello%20Smile%20Care%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.';

type ContactCard = {
  icon: typeof Phone;
  label: string;
  value: string;
  href: string;
  accent: 'teal' | 'emerald' | 'sky' | 'aqua';
  external?: boolean;
};

const contactCards: ContactCard[] = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 89553 77472',
    href: 'tel:+918955377472',
    accent: 'teal',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us instantly',
    href: whatsappLink,
    accent: 'emerald',
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'care@smilecaredental.in',
    href: 'mailto:care@smilecaredental.in',
    accent: 'sky',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Main Market, Sawai Madhopur, Rajasthan 322001',
    href: '#location',
    accent: 'aqua',
  },
];

const accentMap: Record<string, string> = {
  teal: 'bg-teal-100 text-teal-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  sky: 'bg-sky-100 text-sky-700',
  aqua: 'bg-aqua-400/20 text-aqua-600',
};

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">Contact</span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            We are here to help you <span className="text-gradient">smile again</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Reach out any way that suits you — call, WhatsApp, email or simply walk in. A warm,
            reassuring welcome is always waiting.
          </p>
        </div>

        <div className="reveal mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, i) => (
            <a
              key={card.label}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className="group flex flex-col items-start gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover"
              data-reveal-delay={i * 80}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${accentMap[card.accent]}`}
              >
                <card.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {card.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{card.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Hours strip */}
        <div className="reveal mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-teal-100 bg-gradient-to-r from-teal-50/80 to-sky-50/80 p-6 backdrop-blur sm:flex-row sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-teal-blue text-white">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-ink-900">Clinic Hours</p>
              <p className="text-xs text-ink-600">Mon–Sat 9AM–8PM · Sun 10AM–2PM (Emergency)</p>
            </div>
          </div>
          <a href="#book" className="btn-gradient">
            Book an Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
