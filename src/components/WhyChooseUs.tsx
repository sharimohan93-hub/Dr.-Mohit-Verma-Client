import { WHY_CHOOSE_US, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion } from 'motion/react';
import {
  Star,
  Award,
  BadgeIndianRupee,
  Activity,
  HeartHandshake,
  CalendarCheck,
  MapPin,
  Smile,
} from 'lucide-react';

interface WhyChooseUsProps {
  language: Language;
}

export default function WhyChooseUs({ language }: WhyChooseUsProps) {
  const t = TRANSLATIONS[language];

  // Map each WHY_CHOOSE_US ID to an icon component
  const getIcon = (id: string, className: string) => {
    switch (id) {
      case 'reviews':
        return <Star className={className} />;
      case 'experience':
        return <Award className={className} />;
      case 'affordable':
        return <BadgeIndianRupee className={className} />;
      case 'modern':
        return <Activity className={className} />;
      case 'personalized':
        return <HeartHandshake className={className} />;
      case 'easy_booking':
        return <CalendarCheck className={className} />;
      case 'location':
        return <MapPin className={className} />;
      case 'environment':
        return <Smile className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  return (
    <section id="whyus" className="py-24 bg-slate-50 border-y border-gray-100 relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-100/50 rounded-full filter blur-3xl opacity-45 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-100/50 rounded-full filter blur-3xl opacity-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">
            {language === 'en' ? 'PATIENT-FIRST HEALTHCARE' : 'रोगी-प्रथम स्वास्थ्य सेवा'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="why-choose-us-title">
            {t.whyUsTitle}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            {t.whyUsSubtitle}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="why-choose-us-grid">
          {WHY_CHOOSE_US.map((item, i) => {
            const title = language === 'en' ? item.titleEn : item.titleHi;
            const desc = language === 'en' ? item.descEn : item.descHi;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 hover:border-white hover:shadow-xl transition-all duration-300 group flex flex-col gap-4 relative"
                id={`why-us-card-${item.id}`}
              >
                {/* Background accent hover pulse effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/50 to-teal-50/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="space-y-3 relative z-10 flex-1">
                  {/* Styled Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/30 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {getIcon(item.id, 'w-6 h-6')}
                  </div>
                  
                  <div className="space-y-1.5 pt-1">
                    <h4 className="font-serif font-extrabold text-gray-950 text-base leading-snug group-hover:text-blue-600 transition-colors">
                      {title}
                    </h4>
                    <p className="text-xs sm:text-sm font-sans font-medium text-gray-500 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom line slider indicator */}
                <div className="w-0 group-hover:w-1/3 h-[3px] bg-gradient-to-r from-blue-600 to-teal-500 rounded-full transition-all duration-300 relative z-10" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
