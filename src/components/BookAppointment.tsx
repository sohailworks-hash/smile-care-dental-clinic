import { useState } from 'react';
import { Calendar, CheckCircle2, Loader2, Phone, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRipple } from '@/hooks/useRipple';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const timeSlots = [
  '09:00 AM – 10:00 AM',
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 01:00 PM',
  '04:00 PM – 05:00 PM',
  '05:00 PM – 06:00 PM',
  '06:00 PM – 07:00 PM',
  '07:00 PM – 08:00 PM',
];

const treatments = [
  'Routine Checkup & Cleaning',
  'Root Canal Treatment',
  'Teeth Whitening',
  'Braces & Aligners',
  'Dental Implants',
  'Cavity Filling',
  'Tooth Extraction',
  'Kids Dentistry',
  'Cosmetic Dentistry / Veneers',
  'Emergency / Pain Relief',
];

const today = new Date().toISOString().split('T')[0];

export default function BookAppointment() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const ripple = useRipple();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      preferred_date: String(data.get('date') ?? ''),
      preferred_time: String(data.get('time') ?? ''),
      treatment: String(data.get('treatment') ?? ''),
      notes: String(data.get('notes') ?? '').trim() || null,
    };

    if (!payload.name || !payload.phone || !payload.preferred_date || !payload.preferred_time || !payload.treatment) {
      setStatus('error');
      setErrorMsg('Please fill in your name, phone, preferred date, time and treatment.');
      return;
    }

    try {
      const { error } = await supabase.from('appointments').insert(payload);
      if (error) throw error;
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? `Could not submit: ${err.message}. Please call us on +91 89553 77472.`
          : 'Something went wrong. Please call us on +91 89553 77472.',
      );
    }
  };

  return (
    <section id="book" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/80 shadow-card-hover backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left panel */}
            <div className="relative overflow-hidden bg-gradient-teal-blue p-8 text-white sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
                  <Calendar className="h-3.5 w-3.5" /> Book Appointment
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Schedule your visit in under a minute
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  Share your preferred date, time and treatment. Our front desk will call you back
                  to confirm your appointment — usually within a few hours during clinic hours.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-white/70">Prefer to call?</p>
                      <a href="tel:+918955377472" className="font-semibold">+91 89553 77472</a>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 text-xs leading-relaxed text-white/85 backdrop-blur">
                    <p className="font-semibold text-white">Clinic Hours</p>
                    <p className="mt-1">Mon – Sat: 9:00 AM – 8:00 PM</p>
                    <p>Sun: 10:00 AM – 2:00 PM (Emergency by appointment)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-8 sm:p-10">
              {status === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center animate-fade-in">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-teal-100 text-teal-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-ink-900">Request received!</h3>
                  <p className="mt-2 max-w-md text-sm text-ink-600">
                    Thank you for choosing Smile Care Dental Clinic. Our team will call you shortly
                    to confirm your appointment. For urgent queries, call us on{' '}
                    <a href="tel:+918955377472" className="font-semibold text-teal-700">+91 89553 77472</a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-ghost mt-6"
                  >
                    Book another appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Anjali Sharma"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Phone Number" htmlFor="phone">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        pattern="[0-9+\s\-]{7,15}"
                        placeholder="+91 8XXXX XXXXX"
                        className="form-input"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Preferred Date" htmlFor="date">
                      <input id="date" name="date" type="date" required min={today} className="form-input" />
                    </Field>
                    <Field label="Preferred Time" htmlFor="time">
                      <select id="time" name="time" required defaultValue="" className="form-input">
                        <option value="" disabled>
                          Select a time slot
                        </option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Treatment Needed" htmlFor="treatment">
                    <select id="treatment" name="treatment" required defaultValue="" className="form-input">
                      <option value="" disabled>
                        Select a treatment
                      </option>
                      {treatments.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Special Concern / Notes" htmlFor="notes" optional>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Tell us about any pain, allergies, anxiety or specific concerns…"
                      className="form-input resize-none"
                    />
                  </Field>

                  {status === 'error' && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    onClick={ripple}
                    disabled={status === 'submitting'}
                    className="btn-gradient w-full justify-center disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Book Now
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-ink-500">
                    Your information is kept private and used only to schedule your appointment.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.875rem;
          border: 1px solid #ccfbf1;
          background: rgba(255,255,255,0.8);
          padding: 0.7rem 0.9rem;
          font-size: 0.875rem;
          color: #12303d;
          transition: border-color .2s, box-shadow .2s, background .2s;
          outline: none;
        }
        .form-input::placeholder { color: #94a3b8; }
        .form-input:focus {
          border-color: #14b8a6;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(20,184,166,0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-700">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-400">(optional)</span>}
      </span>
      {children}
    </label>
  );
}
