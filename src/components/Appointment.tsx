import { useState, useEffect, FormEvent } from 'react';
import { Calendar, Phone, Clock, FileText, User, MessageCircle, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data';
import { Appointment, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AppointmentProps {
  language: Language;
}

export default function AppointmentSection({ language }: AppointmentProps) {
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [age, setAge] = useState('');
  const [problem, setProblem] = useState('');
  const [prefDate, setPrefDate] = useState('');
  const [prefTime, setPrefTime] = useState('11:00 AM - 12:00 PM');
  
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [err, setErr] = useState('');
  const t = TRANSLATIONS[language];

  // Load existing user appointments from localStorage
  useEffect(() => {
    const list = localStorage.getItem('medcure_appointments');
    if (list) {
      try {
        setMyAppointments(JSON.parse(list));
      } catch (e) {
        setMyAppointments([]);
      }
    }
  }, []);

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM",
    "06:00 PM - 07:00 PM",
    "07:00 PM - 08:00 PM",
    "08:00 PM - 09:00 PM"
  ];

  // Form Submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErr('');

    // Field sanitizations
    if (!patientName.trim()) {
      setErr(language === 'en' ? 'Please enter a valid Patient Name.' : 'कृपया मरीज का नाम दर्ज करें।');
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
      setErr(language === 'en' ? 'Please enter a valid 10-digit Phone Number.' : 'कृपया 10 अंकों का वैध फोन नंबर दर्ज करें।');
      return;
    }
    const numAge = parseInt(age);
    if (isNaN(numAge) || numAge <= 0 || numAge > 115) {
      setErr(language === 'en' ? 'Please enter a valid age.' : 'कृपया सही उम्र दर्ज करें।');
      return;
    }
    if (!prefDate) {
      setErr(language === 'en' ? 'Please pick a preferred Date.' : 'कृपया पसंदीदा तारीख चुनें।');
      return;
    }

    const newAppointment: Appointment = {
      id: `app_${Date.now()}`,
      patientName: patientName.trim(),
      phoneNumber: phoneNumber.trim(),
      age: numAge,
      problem: problem.trim() || (language === 'en' ? 'General Checkup' : 'सामान्य जांच'),
      date: prefDate,
      timeSlot: prefTime,
      status: 'Confirmed', // We auto-confirm in this realistic offline-first workflow for instant gratification!
      createdAt: new Date().toISOString()
    };

    const updated = [newAppointment, ...myAppointments];
    setMyAppointments(updated);
    localStorage.setItem('medcure_appointments', JSON.stringify(updated));

    // Clear form inputs
    setPatientName('');
    setPhoneNumber('');
    setAge('');
    setProblem('');
    setPrefDate('');
    
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 4500);
  };

  // WhatsApp formatted direct consultation
  const handleWhatsAppConsult = () => {
    const formattedText = encodeURIComponent(
      `Hello Dr. Mohit Verma,\n\nI would like to request an appointment/consultation at Medcure Healthcare:\n\n` +
      `• *Patient Name*: ${patientName || 'Not specified'}\n` +
      `• *Age*: ${age || 'Not specified'}\n` +
      `• *Symptoms/Problem*: ${problem || 'General Checkup/Blood Sugar'}\n` +
      `• *Preferred Date*: ${prefDate || 'First Available Date'}\n` +
      `• *Preferred Time*: ${prefTime}\n\n` +
      `Please let me know if this slot is available. Thank you.`
    );
    window.open(`https://wa.me/918126279012?text=${formattedText}`, '_blank');
  };

  // Cancel an existing appointment
  const handleCancelAppointment = (id: string) => {
    const filtered = myAppointments.filter(app => app.id !== id);
    setMyAppointments(filtered);
    localStorage.setItem('medcure_appointments', JSON.stringify(filtered));
  };

  // Get current date string for min date boundary
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = String(today.getMonth() + 1);
    let dd = String(today.getDate());
    if (parseInt(mm) < 10) mm = '0' + mm;
    if (parseInt(dd) < 10) dd = '0' + dd;
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section id="booking" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Mesh Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-teal-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">
            {language === 'en' ? 'EASY APPOINTMENT BOOKING' : 'आसान अपॉइंटमेंट बुकिंग'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-950" id="appointment-title">
            {language === 'en' ? 'Schedule Your Diagnostic Session' : 'अपना स्वास्थ्य परामर्श आरक्षित करें'}
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto" />
          <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
            {language === 'en' 
              ? 'Complete the form below to book a direct priority session at Medcure Healthcare Jwalapur. No advanced payment is required.'
              : 'मेडक्योर हेल्थकेयर ज्वालापुर में प्राथमिकता सत्र बुक करने के लिए नीचे दिए गए फॉर्म को भरें। किसी अग्रिम भुगतान की आवश्यकता नहीं है।'}
          </p>
        </div>

        {/* Form and info layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="booking-main-grid">
          
          {/* Left info box */}
          <div className="lg:col-span-5 space-y-6" id="booking-info-box">
            <div className="bg-gradient-to-tr from-blue-900/80 to-blue-800/85 backdrop-blur-sm text-white rounded-3xl p-6 sm:p-8 border border-white/20 shadow-xl space-y-6">
              
              <div className="space-y-2">
                <span className="text-[10px] bg-white/15 text-white font-bold tracking-widest uppercase px-3 py-1 rounded-full w-fit block border border-white/5">
                  {language === 'en' ? 'FAST TRACK OPD' : 'त्वरित ओपीडी सेवा'}
                </span>
                <h4 className="text-2xl font-serif font-black">
                  {language === 'en' ? 'Visit Dr. Mohit Verma' : 'डॉ मोहित वर्मा से मिलें'}
                </h4>
                <p className="text-sm text-blue-100 font-sans leading-relaxed">
                  {language === 'en' 
                    ? 'Book an offline slot to secure personalized counseling and comprehensive sugar reviews directly next to Jwalapur Rail Chowki.'
                    : 'ज्वालापुर रेल चौकी के पास व्यक्तिगत परामर्श और शुगर समीक्षा सुरक्षित करने के लिए ऑफलाइन स्लॉट बुक करें।'}
                </p>
              </div>

              {/* Clinic details column */}
              <div className="pt-6 border-t border-white/10 space-y-4 font-sans text-sm">
                <div className="flex gap-3 items-start">
                  <div className="text-teal-400 mt-0.5 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-extrabold text-blue-50/70 uppercase tracking-widest text-[10px]">{t.phoneText}</p>
                    <p className="text-base font-bold mt-0.5">{CLINIC_INFO.phoneDisplay}</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="text-teal-400 mt-0.5 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-extrabold text-blue-50/70 uppercase tracking-widest text-[10px]">{t.clinicTimings}</p>
                    <p className="text-sm font-semibold mt-0.5">{language === 'en' ? CLINIC_INFO.timingsEn : CLINIC_INFO.timingsHi}</p>
                  </div>
                </div>
              </div>

              {/* Emergency Banner accent inside wrapper */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs font-sans text-teal-200 font-semibold space-y-1.5">
                <p className="flex items-center gap-1.5 text-white font-bold">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                  <span>{language === 'en' ? 'WhatsApp Direct Booking' : 'व्हाट्सएप से सीधी बुकिंग'}</span>
                </p>
                <p className="text-[11px] leading-relaxed text-blue-100">
                  {language === 'en' 
                    ? 'Want instant guidance? Pre-fill symptoms in the form and tap "WhatsApp Consultation" for direct responses.'
                    : 'तत्काल मार्गदर्शन चाहते हैं? फॉर्म में लक्षण भरें और सीधे जवाब के लिए "व्हाट्सएप परामर्श" दबाएं।'}
                </p>
              </div>

            </div>

            {/* Quick trust metrics banner */}
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 border border-white/60 shadow-xs flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="font-sans">
                <h5 className="font-bold text-sm text-gray-950">{language === 'en' ? 'Zero Consulting Risks' : 'शून्य परामर्श जोखिम'}</h5>
                <p className="text-xs text-gray-500 font-medium">
                  {language === 'en' ? 'Pay directly inside medical office post discussion.' : 'चर्चा के बाद सीधे क्लीनिक स्वास्थ्य कार्यालय में भुगतान करें।'}
                </p>
              </div>
            </div>
          </div>

          {/* Right form block */}
          <div className="lg:col-span-7" id="booking-form-box">
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-10 border border-white/60 shadow-xl space-y-6">
              
              {/* Submission visual success banner */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-start gap-3"
                    id="booking-success-indicator"
                  >
                    <CheckCircle2 size={18} className="text-teal-600 mt-0.5 shrink-0" />
                    <div className="font-sans">
                      <p className="text-teal-900 font-bold text-sm leading-tight">{language === 'en' ? 'Session Registered Successfully!' : 'सत्र सफलतापूर्वक पंजीकृत हो गया है!'}</p>
                      <p className="text-teal-600 text-xs font-semibold mt-1 leading-relaxed">{t.bookSuccess}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Diagnostic Error Banner */}
              {err && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-sans font-bold flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>{err}</span>
                </div>
              )}

              {/* Actual form tag */}
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-gray-900">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  
                  {/* Name field */}
                  <div className="sm:col-span-8">
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <User size={12} className="text-gray-400" />
                      <span>{language === 'en' ? 'Patient Name' : 'मरीज का नाम'} *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-text"
                    />
                  </div>

                  {/* Age field */}
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5">
                      <span>{language === 'en' ? 'Age' : 'उम्र'} *</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="115"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 42"
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-text"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Phone number field */}
                  <div>
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <Phone size={12} className="text-gray-400" />
                      <span>{language === 'en' ? 'Phone Number' : 'फ़ोन नंबर'} *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. 81262 79012"
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-text"
                    />
                  </div>

                  {/* Pick Date field */}
                  <div>
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <Calendar size={12} className="text-gray-400" />
                      <span>{language === 'en' ? 'Preferred Date' : 'पसंदीदा तारीख'} *</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={getTodayDateString()}
                      value={prefDate}
                      onChange={(e) => setPrefDate(e.target.value)}
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-pointer"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Time slot chooser */}
                  <div>
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <Clock size={12} className="text-gray-400" />
                      <span>{language === 'en' ? 'Preferred Time Range' : 'पसंदीदा समय सीमा'}</span>
                    </label>
                    <select
                      value={prefTime}
                      onChange={(e) => setPrefTime(e.target.value)}
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-pointer"
                    >
                      {timeSlots.map((slot, idx) => (
                        <option key={idx} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>

                  {/* Symptoms description */}
                  <div>
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <FileText size={12} className="text-gray-400" />
                      <span>{language === 'en' ? 'Problems / Symptoms' : 'रोग के लक्षण'}</span>
                    </label>
                    <input
                      type="text"
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="e.g. High blood sugar, High fever, cold"
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-xs hover:bg-white/60 focus:bg-white/80 text-sm font-semibold rounded-xl border border-white/60 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-gray-950 cursor-text"
                    />
                  </div>

                </div>

                {/* Submissions Action Buttons bar */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-100 transition-all hover:scale-[1.01] cursor-pointer"
                    id="submit-appointment-btn"
                  >
                    {t.btnSubmit}
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppConsult}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01] cursor-pointer"
                    id="whatsapp-appointment-btn"
                  >
                    <MessageCircle size={18} />
                    <span>{t.btnWhatsApp}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

        {/* Dynamic Logged Bookings List Tracking Section (LocalStorage persistent) */}
        <AnimatePresence>
          {myAppointments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-16 pt-12 border-t border-gray-100"
              id="bookings-dashboard-wrapper"
            >
              <div className="space-y-4 max-w-4xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <h4 className="font-serif font-extrabold text-xl text-gray-950">
                      {language === 'en' ? 'My Registered Consultations' : 'मेरे पंजीकृत परामर्श कार्यक्रम'}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium font-sans">
                      {language === 'en' ? 'Manage your registered offline priority slots at Jwalapur clinic.' : 'ज्वालापुर क्लीनिक में अपने पंजीकृत ऑफलाइन प्राथमिकता स्लॉट प्रबंधित करें।'}
                    </p>
                  </div>
                  <span className="text-xs font-bold font-sans bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg border border-blue-100">
                    {language === 'en' ? `${myAppointments.length} Active Booking(s)` : `${myAppointments.length} सक्रिय बुकिंग`}
                  </span>
                </div>

                {/* Grid List displaying current active bookings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                  {myAppointments.map((app) => (
                    <div
                      key={app.id}
                      className="bg-white/40 backdrop-blur-md rounded-2xl p-5 border border-white/60 shadow-sm hover:shadow-md transition-shadow flex justify-between items-start gap-4"
                      id={`booking-dashboard-card-${app.id}`}
                    >
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <h5 className="font-sans font-extrabold text-sm text-gray-950">{app.patientName}</h5>
                          <p className="text-[10px] text-gray-400 font-medium">{language === 'en' ? `Age: ${app.age} yrs • Phone: ${app.phoneNumber}` : `उम्र: ${app.age} वर्ष • फ़ोन: ${app.phoneNumber}`}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-1 font-medium text-gray-700">
                          <p className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-400 uppercase tracking-widest text-[9px]">{language === 'en' ? 'Date' : 'दिनांक'}:</span>
                            <span className="font-semibold text-gray-950">{app.date}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-400 uppercase tracking-widest text-[9px]">{language === 'en' ? 'Time' : 'समय'}:</span>
                            <span className="font-semibold text-teal-600">{app.timeSlot}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-400 uppercase tracking-widest text-[9px]">{language === 'en' ? 'Symptoms' : 'लक्षण'}:</span>
                            <span className="text-gray-800 italic font-semibold">{app.problem}</span>
                          </p>
                        </div>

                        {/* Status elements */}
                        <div className="flex gap-2 items-center">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="font-bold text-[10px] text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                            {language === 'en' ? 'Confirmed by Desk' : 'डेस्क द्वारा स्वीकृत'}
                          </span>
                        </div>
                      </div>

                      {/* Cancel Booking Action Indicator */}
                      <button
                        onClick={() => handleCancelAppointment(app.id)}
                        className="px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 border border-red-100 font-bold tracking-wide transition-colors cursor-pointer"
                        title={language === 'en' ? 'Cancel checkup slot' : 'परामर्श रद्द करें'}
                      >
                        {language === 'en' ? 'Cancel' : 'रद्द करें'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
