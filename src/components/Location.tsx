import { MapPin, Phone, Clock, Compass, ExternalLink } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion } from 'motion/react';

interface LocationProps {
  language: Language;
}

export default function Location({ language }: LocationProps) {
  const t = TRANSLATIONS[language];

  const handleDirections = () => {
    window.open("https://maps.google.com/?q=Medcure+Healthcare+Shri+Ram+Chowk+Jwalapur+Haridwar", "_blank");
  };

  const handleCall = () => {
    window.location.href = `tel:${CLINIC_INFO.phone}`;
  };

  return (
    <section id="location" className="py-24 bg-slate-50 relative overflow-hidden border-t border-gray-150">
      {/* Background Mesh Orbs */}
      <div className="absolute top-1/4 left-0 w-84 h-84 bg-teal-100 rounded-full filter blur-3xl opacity-45 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-105 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">
            {language === 'en' ? 'CONVENIENT ACCESSIBILITY' : 'आसान पहुंच स्थान'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="location-title">
            {language === 'en' ? 'Find Medcure Healthcare' : 'हमारा पता और मार्गदर्शिका'}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
            {language === 'en' 
              ? 'Situated exactly at Shri Ram Chowk with dedicated diagnostic capabilities, easily accessible from Haridwar and Jwalapur bypass road.'
              : 'श्री राम चौक पर स्थित, जहाँ हरिद्वार और ज्वालापुर बाईपास रोड से आसानी से पहुँचा जा सकता है।'}
          </p>
        </div>

        {/* Content Box layout splits details and Map panel */}
        <div className="bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/60 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch" id="location-panel-grid">
          
          {/* Column 1: Clinic Coordinates in detail */}
          <div className="p-8 sm:p-12 lg:col-span-5 flex flex-col justify-between space-y-8 font-sans" id="location-details-box">
            <div className="space-y-6">
              <span className="text-[10px] bg-blue-50 text-blue-600 font-bold tracking-widest uppercase px-3 py-1 rounded-full w-fit block border border-blue-105/20">
                {language === 'en' ? 'CLINIC COORDINATES' : 'क्लिनिक की जानकारी'}
              </span>

              <h4 className="font-serif font-black text-2xl text-gray-950">
                {language === 'en' ? CLINIC_INFO.nameEn : CLINIC_INFO.nameHi}
              </h4>
              
              <div className="h-[2px] bg-gradient-to-r from-blue-600 to-teal-500 rounded-full w-12" />

              <div className="space-y-5 text-sm font-medium">
                
                {/* Physical address keys */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px] block">{t.addressText}</span>
                    <span className="text-gray-950 text-sm font-semibold mt-1 leading-relaxed block">
                      {language === 'en' ? CLINIC_INFO.addressEn : CLINIC_INFO.addressHi}
                    </span>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px] block">{language === 'en' ? 'OPD Hours' : 'परामर्श समय'}</span>
                    <span className="text-gray-950 text-sm font-semibold mt-1 leading-relaxed block">
                      {language === 'en' ? '10:00 AM — 09:00 PM (Daily)' : 'सुबह 10:00 बजे से रात 9:00 बजे तक (प्रतिदिन)'}
                    </span>
                  </div>
                </div>

                {/* Transit Details (Subway/Bus/Train) */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Compass size={18} />
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px] block">{language === 'en' ? 'Landmark' : 'निकटतम स्थान'}</span>
                    <span className="text-gray-950 text-xs font-semibold mt-1 leading-relaxed block">
                      {language === 'en' 
                        ? '1-minute walk from Rail Police Chowki Jwalapur, Haridwar.'
                        : 'रेलवे पुलिस चौकी ज्वालापुर, हरिद्वार से मात्र 1 मिनट की दूरी पर।'}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-8 border-t border-white/40 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDirections}
                className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-1.5 transition-transform hover:scale-102 cursor-pointer"
                id="location-btn-directions"
              >
                <span>{t.getDirections}</span>
                <ExternalLink size={14} />
              </button>

              <button
                onClick={handleCall}
                className="flex-1 py-3.5 bg-white text-blue-600 border border-blue-100 rounded-xl font-bold text-sm shadow-sm hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                id="location-btn-call"
              >
                <Phone size={16} />
                <span>{language === 'en' ? 'Call Clinic' : 'कॉल करें'}</span>
              </button>
            </div>

          </div>

          {/* Column 2: Embedded Interactive Google Map Iframe */}
          <div className="lg:col-span-7 bg-gray-50 h-[320px] sm:h-[450px] lg:h-auto overflow-hidden relative group" id="location-map-box">
            <iframe
              src={CLINIC_INFO.gmapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Medcure Healthcare Jwalapur Map Location"
            />
            {/* Soft overlay banner instructing click */}
            <div className="absolute top-4 right-4 bg-white/9 text-gray-900 border border-gray-100/50 rounded-lg px-2.5 py-1.5 text-xs font-bold font-sans pointer-events-none drop-shadow-md backdrop-blur-md opacity-90 group-hover:opacity-100 transition-opacity">
              {language === 'en' ? 'Interactive Google Map' : 'इंटरेक्टिव गूगल मानचित्र'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
