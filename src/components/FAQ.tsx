import { useState } from 'react';
import { FAQS, TRANSLATIONS } from '../data';
import { FAQItem, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Search, MessageSquare } from 'lucide-react';

interface FAQProps {
  language: Language;
}

export default function FAQ({ language }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>("faq1"); // Default have first item open for instant guidance
  const [filterTerm, setFilterTerm] = useState('');
  const t = TRANSLATIONS[language];

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  // Safe client side filtering of FAQ list
  const filteredFAQs = FAQS.filter(faq => {
    const term = filterTerm.toLowerCase();
    const matchEn = faq.questionEn.toLowerCase().includes(term) || faq.answerEn.toLowerCase().includes(term);
    const matchHi = faq.questionHi.toLowerCase().includes(term) || faq.answerHi.toLowerCase().includes(term);
    return matchEn || matchHi;
  });

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden border-t border-gray-150">
      {/* Background Mesh Orbs */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-105 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-60 h-60 bg-teal-100 rounded-full filter blur-3xl opacity-35 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">
            {language === 'en' ? 'PATIENT INFORMATION GUIDE' : 'मरीज सूचना गाइड'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="faq-title">
            {t.faqTitle}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
            {t.faqSubtitle}
          </p>

          {/* Inline Filter mechanism inside FAQ */}
          <div className="pt-6 relative max-w-md mx-auto" id="faq-search-wrapper">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={filterTerm}
              onChange={(e) => setFilterTerm(e.target.value)}
              placeholder={language === 'en' ? 'Filter questions...' : 'प्रश्न खोजें...'}
              className="w-full pl-9 pr-4 py-2.5 bg-white text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30 text-gray-950"
              id="faq-filter-input"
            />
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-4" id="faq-accordion-group">
          {filteredFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            const question = language === 'en' ? faq.questionEn : faq.questionHi;
            const answer = language === 'en' ? faq.answerEn : faq.answerHi;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white/40 backdrop-blur-md rounded-2xl border transition-all duration-300 font-sans ${
                  isOpen 
                    ? 'border-white bg-white/70 shadow-md ring-1 ring-white/20' 
                    : 'border-white/60 hover:border-white face-in shadow-xs'
                }`}
                id={`faq-item-card-${faq.id}`}
              >
                {/* Trigger Button bar */}
                <button
                  type="button"
                  onClick={() => handleToggle(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 font-extrabold text-sm sm:text-base text-gray-950 hover:text-blue-600 transition-colors focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${faq.id}`}
                >
                  <span>{question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isOpen ? 'bg-blue-600 border-blue-600 text-white' : 'bg-gray-50 border-gray-100 text-gray-500'
                  }`}>
                    {isOpen ? <Minus size={14} className="stroke-[3]" /> : <Plus size={14} className="stroke-[3]" />}
                  </div>
                </button>

                {/* Sliding collapsible answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                      id={`faq-answer-collapse-${faq.id}`}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed border-t border-gray-50/50">
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* Empty matching message for FAQ query filters */}
        {filteredFAQs.length === 0 && (
          <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-250/70 max-w-xs mx-auto">
            <MessageSquare size={18} className="text-gray-400 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-500">{language === 'en' ? 'No FAQs match your search' : 'कोई प्रासंगिक प्रश्न नहीं मिला'}</p>
          </div>
        )}

      </div>
    </section>
  );
}
