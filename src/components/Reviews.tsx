import { useState, useEffect, FormEvent } from 'react';
import { Star, MessageSquareCode, Check, Award, PlusCircle, CheckCircle } from 'lucide-react';
import { REVIEWS , CLINIC_INFO, TRANSLATIONS } from '../data';
import { Review, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ReviewsProps {
  language: Language;
}

export default function Reviews({ language }: ReviewsProps) {
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form fields
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const t = TRANSLATIONS[language];

  // Load reviews from localStorage + fallback to REVIEWS constant
  useEffect(() => {
    const saved = localStorage.getItem('medcure_reviews');
    if (saved) {
      try {
        setReviewsList(JSON.parse(saved));
      } catch (e) {
        setReviewsList(REVIEWS);
      }
    } else {
      setReviewsList(REVIEWS);
    }
  }, []);

  const handleAddReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newReviewItem: Review = {
      id: `saved_rev_${Date.now()}`,
      author: newName,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 900000)}?auto=format&fit=crop&q=80&w=120&h=120`,
      rating: newRating,
      date: "Just now",
      textEn: newComment,
      textHi: newComment, // generic fallback
      verified: true
    };

    const updated = [newReviewItem, ...reviewsList];
    setReviewsList(updated);
    localStorage.setItem('medcure_reviews', JSON.stringify(updated));

    // Reset state
    setNewName('');
    setNewRating(5);
    setNewComment('');
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowAddForm(false);
    }, 2500);
  };

  const activeReviews = reviewsList;

  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Visual map pin background icon details */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 bg-blue-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-80 h-80 bg-teal-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-blue-600 uppercase">
            {language === 'en' ? 'PATIENT RECOVERY REVIEWS' : 'मरीजों के अनुभव'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="reviews-title">
            {t.reviewsSummary}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            {language === 'en' 
              ? 'Read direct verified testaments and medical feedback of patients treating Type-2 sugar fluctuating triggers in Haridwar.'
              : 'हरिद्वार में टाइप-2 शुगर के उतार-चढ़ाव वाले मरीजों के इलाज और उनके स्वास्थ्य लाभ का प्रत्यक्ष और प्रामाणिक विवरण पढ़ें।'}
          </p>
        </div>

        {/* Rating Overview and Action Bar */}
        <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/60 shadow-lg mb-12" id="reviews-stat-dashboard">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Google Rating Aggregator Badge */}
            <div className="md:col-span-5 text-center md:text-left space-y-4 md:border-r md:border-gray-100 md:pr-10">
              <div className="flex justify-center md:justify-start items-center gap-1">
                <span className="text-6xl font-sans font-black text-gray-950">4.9</span>
                <div className="text-left font-sans pl-1.5">
                  <p className="text-sm font-extrabold text-blue-600">Google Verified</p>
                  <p className="text-xs text-gray-500 font-medium">{t.ratingOutOf} 5.0</p>
                </div>
              </div>
              
              <div className="flex justify-center md:justify-start gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-sm text-gray-500 font-sans font-medium">
                {language === 'en'
                  ? `Based on ${CLINIC_INFO.reviewsCount} completely organic local reviews from Haridwar-Jwalapur.`
                  : `हरिद्वार-ज्वालापुर के ${CLINIC_INFO.reviewsCount} से अधिक पूरी तरह से वास्तविक स्थानीय मरीजों की समीक्षाओं पर आधारित।`}
              </p>
            </div>

            {/* Patients Confidence indicators */}
            <div className="md:col-span-4 space-y-3 font-sans">
              <div className="flex gap-2 items-center text-sm font-semibold text-gray-800">
                <CheckCircle size={16} className="text-teal-600 shrink-0" />
                <span>99% Recommending Patient Rate</span>
              </div>
              <div className="flex gap-2 items-center text-sm font-semibold text-gray-800">
                <CheckCircle size={16} className="text-teal-600 shrink-0" />
                <span>Zero Unnecessary Diagnostic Tests</span>
              </div>
              <div className="flex gap-2 items-center text-sm font-semibold text-gray-800">
                <CheckCircle size={16} className="text-teal-600 shrink-0" />
                <span>Detailed Dialectical Patient Care</span>
              </div>
            </div>

            {/* CTA action trigger */}
            <div className="md:col-span-3 text-center md:text-right">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-sans font-bold text-sm rounded-xl shadow-md transition-all hover:scale-102 cursor-pointer"
                id="btn-simulate-review"
              >
                <PlusCircle size={16} />
                <span>{t.writeReview}</span>
              </button>
            </div>

          </div>

          {/* Collapsible Write Review Form Segment */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 pt-8 border-t border-gray-100 overflow-hidden"
              >
                <form onSubmit={handleAddReviewSubmit} className="space-y-4 max-w-xl mx-auto font-sans">
                  <h4 className="font-extrabold text-base text-gray-900">
                    {language === 'en' ? 'Share Your Medcure Experience' : 'मेडक्योर हेल्थकेयर पर अपना अनुभव साझा करें'}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        {language === 'en' ? 'Your Full Name' : 'आपका पूरा नाम'}
                      </label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="e.g. Priyanshu Negi"
                        className="w-full p-2.5 bg-gray-50 text-sm font-semibold rounded-xl border border-gray-205 focus:outline-none focus:ring-2 focus:ring-blue-600/30 text-gray-955"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        {language === 'en' ? 'Clinic Rating' : 'क्लीनिक रेटिंग'}
                      </label>
                      <div className="flex items-center gap-1.5 h-[38px]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setNewRating(star)}
                            className="text-amber-400 hover:scale-115 transition-transform cursor-pointer"
                          >
                            <Star
                              size={22}
                              className={star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                      {language === 'en' ? 'Your Review Feedback' : 'आपकी समीक्षा प्रतिक्रिया'}
                    </label>
                    <textarea
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                      placeholder={language === 'en' ? 'e.g. Highly satisfied with Dr. Verma\'s diabetes management tips and polite behaviour...' : 'उदा. डॉ. वर्मा के व्यवहार और शुगर नियंत्रण योजना से बहुत संतुष्ट...'}
                      className="w-full p-3 bg-gray-50 text-sm font-medium rounded-xl border border-gray-205 focus:outline-none focus:ring-2 focus:ring-blue-600/30 text-gray-955"
                    />
                  </div>

                  <div className="flex justify-end gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 bg-white text-gray-600 font-bold border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      {language === 'en' ? 'Cancel' : 'रद्द करें'}
                    </button>
                    <button
                      type="submit"
                      disabled={submitSuccess}
                      className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors pointer-events-auto cursor-pointer"
                    >
                      {submitSuccess 
                        ? (language === 'en' ? '✓ Review Posted!' : '✓ समीक्षा पोस्ट की गई!') 
                        : (language === 'en' ? 'Post Review' : 'समीक्षा पोस्ट करें')
                      }
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Dynamic Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="reviews-testimonies-grid">
          {activeReviews.map((rev) => {
            const feedbackText = language === 'en' ? rev.textEn : rev.textHi;

            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4 }}
                className="bg-white/40 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative group"
                id={`review-card-${rev.id}`}
              >
                {/* Micro branding indicators */}
                <div className="absolute top-6 right-6 text-gray-100 group-hover:text-blue-50 transition-colors pointer-events-none">
                  <MessageSquareCode size={36} />
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Reviews Stars count */}
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}
                      />
                    ))}
                  </div>

                  {/* Review narrative body */}
                  <p className="text-gray-700 font-sans italic text-sm sm:text-base leading-relaxed">
                    “{feedbackText}”
                  </p>
                </div>

                {/* Author User Bio panel */}
                <div className="mt-6 pt-5 border-t border-white/40 flex items-center justify-between font-sans">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-950">{rev.author}</h4>
                      <p className="text-[10px] text-teal-600 font-bold flex items-center gap-0.5 uppercase tracking-wider">
                        <Check size={12} className="stroke-[3.5]" />
                        <span>{t.verifiedPatient}</span>
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-gray-400 font-medium">
                    {rev.date}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
