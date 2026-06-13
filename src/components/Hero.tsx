import { Star, Phone, MapPin, Calendar, Award, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, CLINIC_STATS, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion } from 'motion/react';
const doctorImg = "https://content.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-jQeukQ2WII.jpg?imwidth=438.6666666666667";

interface HeroProps {
  language: Language;
  onBookClick: () => void;
}

export default function Hero({ language, onBookClick }: HeroProps) {
  const t = TRANSLATIONS[language];

  const handleCall = () => {
    window.location.href = `tel:${CLINIC_INFO.phone}`;
  };

  const handleDirections = () => {
    window.open("https://maps.google.com/?q=Medcure+Healthcare+Shri+Ram+Chowk+Jwalapur+Haridwar", "_blank");
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-slate-50 overflow-hidden">
      {/* Background Mesh Orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-teal-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline trust details */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-xs font-semibold tracking-wider uppercase font-sans mx-auto lg:mx-0 shadow-sm"
              id="hero-trust-badge"
            >
              <Award size={14} className="text-blue-600 animate-spin-slow" />
              <span>{t.experienceLabel}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              <span className="text-teal-700 font-bold">Haridwar's Pride</span>
            </motion.div>

            {/* Principal Hero heading */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-gray-900 leading-[1.1]"
              id="hero-heading"
            >
              {language === 'en' ? CLINIC_INFO.doctorEn : CLINIC_INFO.doctorHi}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 font-sans mt-2">
                {t.heroTitle}
              </span>
            </motion.h2>

            {/* Subheading supporting statement */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-gray-600 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
              id="hero-subtitle"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* Star ratings bar representation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-3 bg-white/40 backdrop-blur-md py-2 px-4 rounded-xl border border-white/60 w-fit mx-auto lg:mx-0 shadow-sm"
              id="hero-stars-display"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-sm font-sans font-semibold text-gray-700">
                <span className="text-gray-900 font-bold">{CLINIC_INFO.rating}</span> / 5.0
                <span className="text-gray-400 font-normal mx-1.5">|</span>
                <span className="text-blue-600 underline cursor-pointer">{CLINIC_INFO.reviewsCount} Google Reviews</span>
              </div>
            </motion.div>

            {/* Action CTA triggers */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start pt-2"
              id="hero-cta-buttons"
            >
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl font-bold text-base shadow-xl shadow-blue-100 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
                id="hero-btn-book"
              >
                <Calendar size={18} />
                {t.navBookBtn}
              </button>
              
              <button
                onClick={handleCall}
                className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-gray-50 text-blue-600 rounded-xl font-bold text-base border border-blue-100 shadow-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
                id="hero-btn-call"
              >
                <Phone size={18} />
                {t.callNow}
              </button>

              <button
                onClick={handleDirections}
                className="w-full sm:w-auto px-5 py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm border border-gray-200/60 flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] cursor-pointer"
                id="hero-btn-directions"
              >
                <MapPin size={16} className="text-teal-600" />
                {t.getDirections}
              </button>
            </motion.div>

            {/* Language Availability Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-gray-400 font-medium flex items-center justify-center lg:justify-start gap-1 p-1 font-sans"
            >
              <ShieldCheck size={14} className="text-teal-500" />
              <span>{t.languages}</span>
            </motion.div>
          </div>

          {/* Doctor portrait layout with stat badge cards */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 max-w-md mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-blue-100 to-indigo-100 border-4 border-white shadow-2xl shadow-blue-100 aspect-square sm:aspect-[4/5]"
              id="hero-image-wrapper"
            >
              <img
                src={doctorImg}
                alt="Dr. Mohit Verma"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay gradient shroud */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-905/30 via-transparent to-transparent pointer-events-none" />

              {/* Floating emergency direct indicator banner */}
              <div className="absolute top-4 left-4 bg-red-600 text-white rounded-lg px-3 py-1.5 text-xs font-bold font-sans flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>EMERGENCY DIRECT</span>
              </div>
            </motion.div>

            {/* Floating Review Widget Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -right-4 bottom-12 bg-white/70 backdrop-blur-lg rounded-2xl p-4 shadow-xl border border-white/60 hidden sm:flex items-center gap-3.5 z-20 max-w-[200px]"
              id="floating-rating-card"
            >
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                <Star size={20} className="fill-amber-400 text-amber-400" />
              </div>
              <div className="font-sans">
                <p className="text-xs text-gray-500 font-medium">Haridwar Google</p>
                <p className="text-sm font-bold text-gray-950">4.9 Star Rating</p>
                <p className="text-[10px] text-teal-600 font-semibold tracking-wider uppercase">Practo Approved</p>
              </div>
            </motion.div>

            {/* Floating Patient Count Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -left-4 top-24 bg-white/70 backdrop-blur-lg rounded-2xl p-3.5 shadow-xl border border-white/60 hidden sm:flex items-center gap-3 z-20 max-w-[180px]"
              id="floating-count-card"
            >
              <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                <ShieldCheck size={18} />
              </div>
              <div className="font-sans">
                <p className="text-base font-black text-gray-900">250+ Reviews</p>
                <p className="text-[10px] text-gray-500 font-medium">100% Happy Patients</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Real bottom statistical dashboard values for the practice */}
        <div className="mt-20 border-t border-gray-100 pt-10" id="hero-metrics-grid">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {CLINIC_STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="bg-white/40 backdrop-blur-md p-4 rounded-xl border border-white/60 hover:shadow-lg transition-all duration-300"
              >
                <h4 className="text-3xl font-sans font-black text-blue-600 leading-none mb-1.5">{stat.value}</h4>
                <p className="text-sm font-semibold text-gray-950 mb-0.5">{language === 'en' ? stat.labelEn : stat.labelHi}</p>
                <p className="text-xs text-gray-500 font-medium">{language === 'en' ? stat.descEn : stat.descHi}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
