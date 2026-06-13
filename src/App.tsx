/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Specialities from './components/Specialities';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import AppointmentSection from './components/Appointment';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { Language } from './types';
import { Phone, MessageCircle, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_INFO } from './data';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [showToTop, setShowToTop] = useState(false);

  // Active section tracker using standard IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'about', 'specialties', 'whyus', 'reviews', 'gallery', 'booking', 'location', 'faq'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // trigger active section near screen centers
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((secId) => {
        const el = document.getElementById(secId);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Back to top scroll visibility tracker
  useEffect(() => {
    const toggleToTop = () => {
      setShowToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleToTop);
    return () => window.removeEventListener('scroll', toggleToTop);
  }, []);

  const handleScrollToBooking = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingEl.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-gray-800 antialiased selection:bg-blue-600/10 selection:text-blue-600 flex flex-col justify-between" id="app-root-shell">
      
      {/* Sticky Header Navbar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        activeSection={activeSection}
      />

      {/* Main Structural Blocks */}
      <main className="flex-1">
        <Hero language={language} onBookClick={handleScrollToBooking} />
        <About language={language} />
        <Specialities language={language} />
        <WhyChooseUs language={language} />
        <Reviews language={language} />
        <Gallery language={language} />
        <AppointmentSection language={language} />
        <Location language={language} />
        <FAQ language={language} />
      </main>

      {/* Structured Footer */}
      <Footer language={language} />

      {/* FLOATING ACTION OVERLAY CONTROLS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5" id="floating-interaction-controls">
        
        {/* Floating WhatsApp dialer */}
        <motion.a
          href={`https://wa.me/918126279012?text=Hello%20Dr.%20Mohit%20Verma%2C%20I%20would%20like%20to%20request%20an%20appointment%20consultation.`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-500/10 transition-colors"
          title="Consult via WhatsApp"
          id="float-whatsapp"
        >
          <MessageCircle size={26} className="fill-white text-emerald-500 stroke-[1.5]" />
        </motion.a>

        {/* Floating Emergency Direct call widget */}
        <motion.a
          href={`tel:${CLINIC_INFO.phone}`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-13 h-13 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-xl shadow-blue-500/10 transition-colors"
          title="Instant Phone Call"
          id="float-call-now"
        >
          <Phone size={24} className="fill-white text-blue-600 stroke-[1.5] animate-pulse" />
        </motion.a>

        {/* Back-to-Top trigger */}
        <AnimatePresence>
          {showToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleScrollToTop}
              className="w-13 h-13 rounded-full bg-white hover:bg-gray-50 border border-gray-150 text-gray-700 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              title="Back to Top"
              id="float-scroll-to-top"
            >
              <ChevronUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
