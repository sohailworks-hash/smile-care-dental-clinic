import { Clock, MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import { useRipple } from '@/hooks/useRipple';

const mapsQuery = encodeURIComponent('Sawai Madhopur, Rajasthan, India');
const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
const whatsappLink = 'https://wa.me/918955377472?text=Hello%20Smile%20Care%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.';

export default function Location() {
  const ripple = useRipple();
  return (
    <section id="location" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">
            <MapPin className="h-3.5 w-3.5" /> Find Us
          </span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Visit us in the heart of <span className="text-gradient">Sawai Madhopur</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            We are easy to reach and always ready to welcome you. Call ahead for emergencies or
            tap below for directions.
          </p>
        </div>

        <div className="reveal mt-12 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          {/* Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/70 shadow-card">
            <iframe
              title="Smile Care Dental Clinic location on Google Maps"
              src={mapsEmbed}
              className="h-full min-h-[20rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>

          {/* Info + actions */}
          <div className="flex flex-col gap-4">
            <div className="glass-card">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-100 text-teal-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-500">
                    Address
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink-900">
                    Main Market, Sawai Madhopur,
                    <br />
                    Rajasthan 322001, India
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-500">
                    Clinic Hours
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink-900">Mon – Sat: 9:00 AM – 8:00 PM</p>
                  <p className="text-sm font-medium text-ink-900">Sun: 10:00 AM – 2:00 PM</p>
                  <p className="text-xs text-ink-500">(Emergency by appointment)</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+918955377472" onClick={ripple} className="btn-gradient justify-center">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-7 py-3.5 text-sm font-semibold text-emerald-700 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <a
              href={mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full justify-center"
            >
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
