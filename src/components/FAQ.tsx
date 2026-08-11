import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqs } from '@/data/content';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-5">
            <HelpCircle className="h-3.5 w-3.5" /> FAQ
          </span>
          <h2 className="heading-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Answers to your <span className="text-gradient">common questions</span>
          </h2>
          <p className="mt-5 text-base text-ink-700">
            Everything you need to know about pain management, insurance, treatment timelines,
            aftercare and emergencies.
          </p>
        </div>

        <div className="reveal mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border bg-white/80 backdrop-blur-xl transition-all duration-300 ${
                  isOpen ? 'border-teal-300 shadow-card' : 'border-white/70 shadow-soft'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-sm font-bold text-ink-900 sm:text-base">
                    {faq.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? 'rotate-180 bg-gradient-teal-blue text-white' : 'bg-teal-50 text-teal-700'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600 sm:px-6">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mx-auto mt-10 max-w-3xl rounded-2xl border border-teal-100 bg-teal-50/70 p-6 text-center backdrop-blur">
          <p className="text-sm text-ink-700">
            Still have a question? We are happy to help.
          </p>
          <a href="tel:+918955377472" className="btn-gradient mt-4">
            Call +91 89553 77472
          </a>
        </div>
      </div>
    </section>
  );
}
