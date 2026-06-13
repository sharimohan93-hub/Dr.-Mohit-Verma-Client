import { MapPin, Phone, Clock, Mail, Heart, CalendarCheck } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data';
import { Language } from '../types';

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];

  // Helper smooth scroller
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90; // offset spacing for sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 font-sans border-t border-gray-900" id="main-clinic-footer">
      
      {/* Top CTA Banner widget */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 py-10 px-4 text-center text-white border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-500/10 rounded-full filter blur-2xl transform -translate-y-1/2 pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <h4 className="font-serif font-black text-xl sm:text-2xl tracking-tight">
            {language === 'en' 
              ? `Need Immediate Outpatient Support at Jwalapur?` 
              : `ज्वालापुर में तत्काल बाहरी मरीज सहायता की आवश्यकता है?`}
          </h4>
          <p className="text-xs sm:text-sm text-blue-150 max-w-2xl mx-auto font-medium leading-relaxed">
            {language === 'en'
              ? `Call Medcure clinic helpdesk directly to lock in emergency appointments with Dr. Mohit Verma during public clinical hours.`
              : `सार्वजनिक नैदानिक ​​घंटों के दौरान डॉ. मोहित वर्मा के साथ आपातकालीन अपॉइंटमेंट बुक करने के लिए सीधे मेडक्योर क्लिनिक हेल्पडेस्क पर कॉल करें।`}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 pt-2">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-102"
            >
              <Phone size={16} />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <button
              onClick={() => handleScrollTo('booking')}
              className="w-full sm:w-auto px-6 py-3 bg-white text-blue-900 font-bold hover:bg-blue-50 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-transform hover:scale-102 cursor-pointer"
            >
              <CalendarCheck size={16} className="text-teal-600" />
              <span>{t.navBookBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Col 1: Bio */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white flex items-center justify-center font-bold text-base shadow-md">
                M
              </div>
              <div>
                <h5 className="font-bold text-base text-white">{CLINIC_INFO.nameEn}</h5>
                <p className="text-[10px] text-teal-550 font-bold uppercase tracking-wider">{language === 'en' ? CLINIC_INFO.specializationEn : CLINIC_INFO.specializationHi}</p>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              {language === 'en'
                ? `Professional diabetology & general medicine services delivered by ${CLINIC_INFO.doctorEn} at Shri Ram Chowk Jwalapur, Haridwar. High-level clinical diagnostics, personalized diet solutions, and modern diabetes controls.`
                : `${CLINIC_INFO.doctorHi} द्वारा श्री राम चौक ज्वालापुर, हरिद्वार में प्रदान की जाने वाली पेशेवर डायबेटोलॉजी और सामान्य चिकित्सा सेवाएं। आधुनिक डायबिटीज़ केयर और उपचार के अनुकूलित समाधान।`}
            </p>

            {/* Medical Badges list */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-[10px] bg-gray-900 border border-gray-800 text-teal-400 font-bold px-2.5 py-1 rounded-md">
                ISO 9001 Approved
              </span>
              <span className="text-[10px] bg-gray-900 border border-gray-800 text-blue-450 font-bold px-2.5 py-1 rounded-md">
                Verified Practitioner
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-4 space-y-4 font-sans text-xs">
            <h5 className="text-white font-extrabold text-sm tracking-wider uppercase">{t.quickLinks}</h5>
            <div className="h-[2px] bg-blue-600 rounded-full w-8" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 font-semibold">
              <button onClick={() => handleScrollTo('hero')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navHome}
              </button>
              <button onClick={() => handleScrollTo('about')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navAbout}
              </button>
              <button onClick={() => handleScrollTo('specialties')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navSpecialties}
              </button>
              <button onClick={() => handleScrollTo('whyus')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navWhyUs}
              </button>
              <button onClick={() => handleScrollTo('reviews')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navReviews}
              </button>
              <button onClick={() => handleScrollTo('gallery')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navGallery}
              </button>
              <button onClick={() => handleScrollTo('faq')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {t.navFaq}
              </button>
              <button onClick={() => handleScrollTo('location')} className="text-left text-gray-400 hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Location' : 'पता'}
              </button>
            </div>
          </div>

          {/* Col 3: Hours & info */}
          <div className="md:col-span-4 space-y-4 text-xs font-sans">
            <h5 className="text-white font-extrabold text-sm tracking-wider uppercase">{t.clinicTimings}</h5>
            <div className="h-[2px] bg-blue-600 rounded-full w-8" />
            
            <div className="space-y-3.5 font-medium leading-normal">
              <div className="flex gap-2.5 items-start">
                <Clock size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold">{language === 'en' ? 'Regular consultations' : 'नियमित परामर्श घंटे'}</p>
                  <p className="text-gray-500 font-semibold mt-0.5">{language === 'en' ? CLINIC_INFO.timingsEn : CLINIC_INFO.timingsHi}</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start pt-2 border-t border-gray-900">
                <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold">{t.addressText}</p>
                  <p className="text-gray-505 font-semibold leading-relaxed mt-0.5">
                    {language === 'en' ? CLINIC_INFO.addressEn : CLINIC_INFO.addressHi}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Brand Copyright legal lines */}
        <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-gray-500 font-medium">
          <p className="text-center md:text-left">
            © {currentYear} <strong>{CLINIC_INFO.nameEn}</strong>. {t.allRightsReserved}
          </p>
          <p className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart size={12} className="text-red-650 fill-red-650 animate-pulse text-red-500" />
            <span>for community health in Jwalapur Uttarakhand.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
