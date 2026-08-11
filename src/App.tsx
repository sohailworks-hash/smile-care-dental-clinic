import { useEffect, useState } from 'react';
import AnimatedBackground from '@/components/AnimatedBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import ServiceMenu from '@/components/ServiceMenu';
import Doctors from '@/components/Doctors';
import SmileGallery from '@/components/SmileGallery';
import BookAppointment from '@/components/BookAppointment';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import SpecialOffers from '@/components/SpecialOffers';
import Technology from '@/components/Technology';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (scrolled / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
      <div
        className="h-full bg-gradient-teal-blue transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default function App() {
  // Reveal animations run on mount; the hook re-scans when sections mount.
  useScrollReveal([]);

  return (
    <div className="relative min-h-screen text-ink-900">
      <AnimatedBackground />
      <div className="relative z-10">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <WhyChooseUs />
          <Services />
          <ServiceMenu />
          <Doctors />
          <SmileGallery />
          <Stats />
          <BookAppointment />
          <Testimonials />
          <SpecialOffers />
          <Technology />
          <FAQ />
          <Location />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </div>
  );
}
