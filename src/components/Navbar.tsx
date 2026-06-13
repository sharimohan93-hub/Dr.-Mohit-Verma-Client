import { useState, useEffect } from 'react';
import { Menu, X, Phone, Globe, Calendar } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeSection: string;
}

export default function Navbar({ language, setLanguage, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // offset for sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'hero', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'specialties', label: t.navSpecialties },
    { id: 'whyus', label: t.navWhyUs },
    { id: 'reviews', label: t.navReviews },
    { id: 'gallery', label: t.navGallery },
    { id: 'faq', label: t.navFaq },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top emergency announcement bar */}
      <div className="bg-red-600 text-white text-center py-1.5 px-4 text-xs font-semibold tracking-wider flex items-center justify-center gap-2 overflow-hidden shadow-inner font-sans">
        <motion.div
          animate={{ x: [20, 0, 0] }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span>{t.emergencyBanner}</span>
        </motion.div>
      </div>

      {/* Main navigation header bar */}
      <nav
        id="navbar-container"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/75 backdrop-blur-lg shadow-lg shadow-slate-100/10 py-3 border-b border-white/45'
            : 'bg-white/50 backdrop-blur-md py-4 border-b border-white/25'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Logo area */}
            <div 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 cursor-pointer group"
              id="clinic-logo-trigger"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-200 group-hover:scale-105 transition-transform duration-300">
                M
              </div>
              <div>
                <h1 className="font-sans font-bold text-lg leading-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                  {CLINIC_INFO.nameEn}
                </h1>
                <p className="font-mono text-[10px] text-teal-600 tracking-wider uppercase font-semibold">
                  {language === 'en' ? CLINIC_INFO.specializationEn : CLINIC_INFO.specializationHi}
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-5">
              <div className="flex gap-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50/80 font-semibold'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Language switcher */}
              <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-gray-50">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                    language === 'en'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                    language === 'hi'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  हिन्दी
                </button>
              </div>

              {/* Header CTA Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg border border-blue-100 transition-colors cursor-pointer"
                  title="Call Clinic"
                  id="nav-call-phone"
                >
                  <Phone size={18} className="animate-pulse" />
                </a>
                <button
                  onClick={() => scrollToSection('booking')}
                  className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md shadow-blue-100 flex items-center gap-1.5 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                  id="nav-book-appointment-btn"
                >
                  <Calendar size={16} />
                  {t.navBookBtn}
                </button>
              </div>
            </div>

            {/* Mobile Actions Overlay */}
            <div className="flex lg:hidden items-center gap-2">
              <div className="flex items-center border border-gray-200 rounded-md p-0.5 bg-gray-50 mr-1">
                <button
                  onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                  className="px-2 py-0.5 text-xs font-bold rounded text-blue-600 bg-white shadow-xs flex items-center gap-1"
                >
                  <Globe size={12} />
                  {language === 'en' ? 'हिन्दी' : 'EN'}
                </button>
              </div>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100"
                aria-label="Toggle navigation menu"
                id="mobile-menu-hamburger"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white border-b border-blue-50 overflow-hidden"
              id="mobile-navigation-dropdown"
            >
              <div className="px-4 pt-2 pb-6 space-y-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-medium transition-all ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50 font-bold'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-4 border-t border-gray-100 flex flex-col gap-2.5">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="w-full bg-blue-50 text-blue-600 py-3 rounded-lg text-center font-bold flex items-center justify-center gap-2 border border-blue-100"
                  >
                    <Phone size={18} />
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <button
                    onClick={() => scrollToSection('booking')}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-lg font-semibold text-center flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Calendar size={18} />
                    {t.navBookBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
