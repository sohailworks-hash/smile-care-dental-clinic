import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const whatsappLink = 'https://wa.me/918955377472?text=Hello%20Smile%20Care%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.';

/** Floating quick-action buttons that appear after scrolling. */
export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex flex-col gap-3 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <a
        href="tel:+918955377472"
        aria-label="Call Smile Care Dental Clinic"
        className="group grid h-13 w-13 place-items-center rounded-full bg-gradient-teal-blue p-3.5 text-white shadow-glow transition-all hover:-translate-y-0.5 hover:shadow-glow-blue"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative grid h-13 w-13 place-items-center rounded-full bg-emerald-500 p-3.5 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
        <MessageCircle className="relative h-5 w-5" />
      </a>
    </div>
  );
}
