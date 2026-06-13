import { useState } from 'react';
import * as Icons from 'lucide-react';
import { SPECIALTIES, TRANSLATIONS } from '../data';
import { Specialty, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, CheckCircle2, ArrowRight } from 'lucide-react';

interface SpecialitiesProps {
  language: Language;
}

// Helper component to render Lucide icons dynamically
const SpecialtyIcon = ({ iconName, className }: { iconName: string; className?: string }) => {
  // Safe dynamic icon importer matching standard Lucide icon map
  const IconComponent = (Icons as any)[iconName] || Icons.Activity;
  return <IconComponent className={className} size={28} />;
};

export default function Specialities({ language }: SpecialitiesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);
  const t = TRANSLATIONS[language];

  // Filtering specialties based on search term (checks both English and Hindi text)
  const filteredSpecialties = SPECIALTIES.filter((item) => {
    const term = searchTerm.toLowerCase();
    const matchEn = item.titleEn.toLowerCase().includes(term) || item.descriptionEn.toLowerCase().includes(term);
    const matchHi = item.titleHi.toLowerCase().includes(term) || item.descriptionHi.toLowerCase().includes(term);
    return matchEn || matchHi;
  });

  return (
    <section id="specialties" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative vector shape background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-100/40 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-85 h-85 bg-blue-100/40 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-blue-600 uppercase">
            {language === 'en' ? 'OUR MEDICAL EXPERTISE' : 'हमारी चिकित्सा विशेषता'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="specialties-title">
            {t.specialtiesTitle}
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            {language === 'en' 
              ? 'Providing specialized endocrine care and general practice consultations with a decade of clinical experience in Haridwar.'
              : 'हरिद्वार में एक दशक के समृद्ध नैदानिक ​​अनुभव के साथ विशेष एंडोक्राइन देखभाल और सामान्य अभ्यास परामर्श प्रदान करना।'}
          </p>

          {/* Search Bar filter */}
          <div className="pt-6 relative max-w-md mx-auto" id="specialties-search-container">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-3 bg-white hover:bg-gray-50/50 focus:bg-white text-sm font-semibold rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all shadow-sm shadow-blue-100/10 text-gray-900"
              id="specialties-search-input"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-900 cursor-pointer"
                title="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="specialties-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredSpecialties.map((item, index) => {
              const title = language === 'en' ? item.titleEn : item.titleHi;
              const desc = language === 'en' ? item.descriptionEn : item.descriptionHi;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-xs hover:shadow-xl hover:border-white transition-all duration-300 group flex flex-col justify-between"
                  id={`specialty-card-${item.id}`}
                >
                  <div className="space-y-4">
                    {/* Circle Icon Container */}
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100/50 text-blue-600 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-teal-500 group-hover:text-white group-hover:scale-105 transition-all duration-300 shadow-xs">
                      <SpecialtyIcon iconName={item.iconName} />
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif font-extrabold text-lg text-gray-950 group-hover:text-blue-600 transition-colors">
                        {title}
                      </h4>
                      <p className="text-xs sm:text-sm font-sans font-medium text-gray-500 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/40 mt-5 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedSpecialty(item)}
                      className="text-xs font-sans font-bold text-blue-600 group-hover:text-teal-600 flex items-center gap-1 transition-all cursor-pointer"
                      id={`btn-learn-more-${item.id}`}
                    >
                      <span>{t.learnMore}</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform" />
                    </button>
                    <span className="text-[10px] uppercase tracking-wider font-sans font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                      {language === 'en' ? 'Verified' : 'सत्यापित'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty status representation when search is unsuccessful */}
        {filteredSpecialties.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200 mt-6 max-w-md mx-auto"
            id="empty-specialties-search"
          >
            <div className="w-12 h-12 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mx-auto mb-3">
              <Search size={22} />
            </div>
            <p className="text-sm sm:text-base font-bold text-gray-700">
              {language === 'en' ? 'No matching services found' : 'कोई मिलान सेवा नहीं मिली'}
            </p>
            <p className="text-xs text-gray-400 font-medium mt-1">
              {language === 'en' ? 'Try searching different health terms like "sugar", "fever", or "BP".' : 'विभिन्न शब्दों जैसे "शुगर", "बुखार", या "बीपी" का उपयोग करके खोजें।'}
            </p>
          </motion.div>
        )}

        {/* Specialty Details Lightbox Modal overlay */}
        <AnimatePresence>
          {selectedSpecialty && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSpecialty(null)}
                className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs cursor-pointer"
                id="modal-backdrop"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white/80 backdrop-blur-xl rounded-3xl w-full max-w-lg overflow-hidden border border-white/60 shadow-2xl relative z-20"
                id="specialty-details-modal"
              >
                {/* Header banner */}
                <div className="bg-gradient-to-tr from-blue-600 to-teal-500 p-6 text-white relative">
                  <button
                    onClick={() => setSelectedSpecialty(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                    id="btn-close-specialty-modal"
                    title={t.close}
                  >
                    <X size={18} />
                  </button>

                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0 border border-white/10">
                      <SpecialtyIcon iconName={selectedSpecialty.iconName} />
                    </div>
                    <div>
                      <span className="text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-white">
                        {language === 'en' ? 'Clinical Service Guide' : 'चिकित्सा सेवा गाइड'}
                      </span>
                      <h4 className="text-xl font-serif font-extrabold mt-1">
                        {language === 'en' ? selectedSpecialty.titleEn : selectedSpecialty.titleHi}
                      </h4>
                    </div>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 space-y-5 font-sans text-gray-800">
                  <div className="space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400">
                      {language === 'en' ? 'Clinical Overview' : 'चिकित्सीय अवलोकन'}
                    </h5>
                    <p className="text-sm font-medium text-gray-650 leading-relaxed">
                      {language === 'en' ? selectedSpecialty.descriptionEn : selectedSpecialty.descriptionHi}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400">
                      {language === 'en' ? 'Specialized Care & Management' : 'विशेषज्ञतापूर्ण देखभाल एवं प्रबंधन'}
                    </h5>
                    <p className="text-sm text-gray-900 leading-relaxed font-semibold bg-white/40 backdrop-blur-xs p-3 rounded-xl border border-white/60">
                      {language === 'en' ? selectedSpecialty.longDescriptionEn : selectedSpecialty.longDescriptionHi}
                    </p>
                  </div>

                  {/* Trust markers inside details */}
                  <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-3.5">
                    <div className="flex gap-2 items-center">
                      <CheckCircle2 size={16} className="text-teal-600" />
                      <span className="text-xs font-bold text-gray-700">{language === 'en' ? 'Experienced Care' : 'अनुभवी चिकित्सकों द्वारा'}</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      <CheckCircle2 size={16} className="text-teal-600" />
                      <span className="text-xs font-bold text-gray-700">{language === 'en' ? 'Regular Monitoring' : 'नियमित निगरानी'}</span>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-end gap-2 text-xs">
                  <button
                    onClick={() => {
                      setSelectedSpecialty(null);
                      const bookingSection = document.getElementById('booking');
                      if (bookingSection) {
                        bookingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all cursor-pointer"
                  >
                    {t.navBookBtn}
                  </button>
                  <button
                    onClick={() => setSelectedSpecialty(null)}
                    className="px-4 py-2 bg-white text-gray-700 font-bold border border-gray-200 rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    {t.close}
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
