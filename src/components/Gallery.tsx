import { useState, useRef } from 'react';
import { GALLERY_ITEMS, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronRight, ChevronLeft, Award, Compass, Move } from 'lucide-react';

// Import our custom-generated images
import receptionImg from '../assets/images/clinic_reception_1780039030863.png';
import consultImg from '../assets/images/consultation_room_1780039052853.png';
import portraitImg from '../assets/images/doctor_portrait_1780039005501.png';

interface GalleryProps {
  language: Language;
}

export default function Gallery({ language }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const t = TRANSLATIONS[language];

  // Drag-panning state for 360-degree immersive views
  const panRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startPanning = (clientX: number) => {
    if (!panRef.current) return;
    setIsPanning(true);
    setStartX(clientX - panRef.current.offsetLeft);
    setScrollLeft(panRef.current.scrollLeft);
  };

  const panMove = (clientX: number) => {
    if (!isPanning || !panRef.current) return;
    const x = clientX - panRef.current.offsetLeft;
    const walk = (x - startX) * 1.6; // multiplier sensitivity for seamless pan
    panRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopPanning = () => {
    setIsPanning(false);
  };

  // Resolve the visual source of gallery items (static link vs local generated asset)
  const getImgSrc = (item: typeof GALLERY_ITEMS[0]) => {
    if (item.isGenerated) {
      if (item.key === 'clinic_reception') return receptionImg;
      if (item.key === 'consultation_room') return consultImg;
      if (item.key === 'doctor_portrait') return portraitImg;
    }
    return item.imageUrl || '';
  };

  const handleNext = () => {
    if (activeIndex !== null) {
      setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = () => {
    if (activeIndex !== null) {
      setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-slate-50 relative overflow-hidden border-t border-gray-150">
      {/* Background Mesh Orbs */}
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-teal-105 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">
            {language === 'en' ? 'INSIDE MEDCURE CLINIC' : 'मेडक्योर क्लिनिक के अंदर'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="gallery-title">
            {t.galleryTitle}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            {t.gallerySubtitle}
          </p>
        </div>

        {/* Gallery Multi-column Grid */}
        {GALLERY_ITEMS.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid-items">
            {GALLERY_ITEMS.map((item, index) => {
              const title = language === 'en' ? item.titleEn : item.titleHi;
              const desc = language === 'en' ? item.descriptionEn : item.descriptionHi;
              const src = getImgSrc(item);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => setActiveIndex(index)}
                  className="group relative h-72 rounded-2xl overflow-hidden border border-white/60 shadow-xs hover:shadow-xl cursor-pointer bg-white/40 backdrop-blur-sm"
                  id={`gallery-item-${item.id}`}
                >
                  {/* Photo Element */}
                  <img
                    src={src}
                    alt={title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark Shroud Accent overlay */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-11 h-11 bg-white/9 text-white backdrop-blur-md rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300 shadow-md">
                      <Eye size={20} className="text-blue-600" />
                    </div>
                  </div>

                  {/* Title Card layout overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-white">
                    <h4 className="font-sans font-bold text-sm leading-tight tracking-wide">
                      {title}
                    </h4>
                    <p className="text-[10px] text-teal-300 font-medium mt-1 leading-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
                      {desc}
                    </p>
                  </div>

                  {/* Badge specifying generated premium assets */}
                  {item.isGenerated && (
                    <span className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-xs text-[9px] text-white font-bold tracking-wider px-2 py-0.5 rounded-md uppercase flex items-center gap-1 shadow-sm">
                      <Award size={10} />
                      <span>HQ Original</span>
                    </span>
                  )}

                  {/* Badge for interactive 360-degree panorama */}
                  {item.is360 && (
                    <span className="absolute top-3 left-3 bg-teal-600/95 backdrop-blur-xs text-[9px] text-white font-bold tracking-wider px-2.5 py-1 rounded-md uppercase flex items-center gap-1.5 shadow-md">
                      <Compass size={11} className="animate-spin" style={{ animationDuration: '6s' }} />
                      <span>360° Virtual Tour</span>
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 px-6 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 max-w-sm mx-auto shadow-sm" id="empty-gallery-state">
            <span className="text-3xl block">📷</span>
            <h4 className="text-sm font-sans font-black text-gray-900 mt-3">
              {language === 'en' ? 'Photos Coming Soon' : 'तस्वीरें जल्द ही आ रही हैं'}
            </h4>
            <p className="text-xs text-gray-500 font-medium mt-1.5 leading-relaxed">
              {language === 'en' 
                ? 'Our clinic gallery is currently being updated with brand new clinical photographs.' 
                : 'हमारा क्लिनिक गैलरी वर्तमान में नई क्लिनिकल तस्वीरों के साथ अपडेट किया जा रहा है।'}
            </p>
          </div>
        )}

        {/* Full-screen Lightbox Gallery Overlay */}
        <AnimatePresence>
          {activeIndex !== null && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              
              {/* Dark back-shroud */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveIndex(null)}
                className="absolute inset-0 bg-neutral-950/95 cursor-pointer"
              />

              {/* Close Button top-right */}
              <button
                onClick={() => setActiveIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-10 cursor-pointer"
                title={t.close}
                id="lightbox-close-btn"
              >
                <X size={24} />
              </button>

              {/* Main lightbox card container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-4xl w-full max-h-[85vh] bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 border border-white/60"
                id="lightbox-container"
              >
                {/* Photo space */}
                <div className="md:flex-1 bg-black relative flex items-center justify-center aspect-video md:aspect-auto md:h-[500px] overflow-hidden select-none">
                  {GALLERY_ITEMS[activeIndex].is360 ? (
                    <div 
                      ref={panRef}
                      onMouseDown={(e) => startPanning(e.pageX)}
                      onMouseMove={(e) => panMove(e.pageX)}
                      onMouseUp={stopPanning}
                      onMouseLeave={stopPanning}
                      onTouchStart={(e) => startPanning(e.touches[0].pageX)}
                      onTouchMove={(e) => panMove(e.touches[0].pageX)}
                      onTouchEnd={stopPanning}
                      className="w-full h-full overflow-x-auto scrollbar-none select-none relative flex items-center cursor-grab active:cursor-grabbing"
                    >
                      <img
                        src={getImgSrc(GALLERY_ITEMS[activeIndex])}
                        alt="360 Clinic Panorama"
                        className="h-full max-w-none min-w-[220%] md:min-w-[180%] object-cover pointer-events-none select-none"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Swipe drag hint tooltip indicator */}
                      <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none z-10 px-4">
                        <span className="bg-neutral-900/85 backdrop-blur-md text-white/95 text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg tracking-wide border border-white/10">
                          <Move size={12} className="animate-pulse text-teal-400" />
                          <span>
                            {language === 'en' 
                              ? 'Interactive 360°: Drag or Touch-Swipe Left/Right to pan clinical view' 
                              : 'इंटरएक्टिव ३६०°: क्लिनिकल व्यू देखने के लिए बाएं/दाएं ड्रैग करें'}
                          </span>
                        </span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={getImgSrc(GALLERY_ITEMS[activeIndex])}
                      alt={language === 'en' ? GALLERY_ITEMS[activeIndex].titleEn : GALLERY_ITEMS[activeIndex].titleHi}
                      className="max-w-full max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  {/* Step Left Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-4 p-2 rounded-full bg-black/45 hover:bg-black/60 text-white transition-all cursor-pointer z-20"
                    title="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {/* Step Right Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-4 p-2 rounded-full bg-black/45 hover:bg-black/60 text-white transition-all cursor-pointer z-20"
                    title="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* Narrative Details column right */}
                <div className="p-6 md:w-80 bg-white/70 backdrop-blur-md border-l border-white/50 flex flex-col justify-between font-sans">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md font-bold tracking-wider uppercase block w-fit">
                      {language === 'en' ? `Medcure Gallery ${activeIndex + 1}/${GALLERY_ITEMS.length}` : `क्लिनिक गैलरी ${activeIndex + 1}/${GALLERY_ITEMS.length}`}
                    </span>
                    
                    <h4 className="text-lg font-serif font-black text-gray-950">
                      {language === 'en' ? GALLERY_ITEMS[activeIndex].titleEn : GALLERY_ITEMS[activeIndex].titleHi}
                    </h4>
                    
                    <p className="text-sm font-medium text-gray-500 leading-relaxed">
                      {language === 'en' ? GALLERY_ITEMS[activeIndex].descriptionEn : GALLERY_ITEMS[activeIndex].descriptionHi}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-100 space-y-3 mt-6">
                    <button
                      onClick={() => {
                        setActiveIndex(null);
                        const bookingSection = document.getElementById('booking');
                        if (bookingSection) {
                          bookingSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2.5 rounded-xl font-bold text-xs text-center shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
                    >
                      {t.navBookBtn}
                    </button>
                    <p className="text-[10px] text-gray-400 font-medium text-center">
                      {language === 'en' ? 'Medcure Healthcare • Haridwar' : 'मेडक्योर हेल्थकेयर • हरिद्वार'}
                    </p>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
