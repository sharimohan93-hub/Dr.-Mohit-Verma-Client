import { Award, BookOpen, Stethoscope, Heart, ShieldAlert, Sparkles } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data';
import { Language } from '../types';
import { motion } from 'motion/react';
const doctorAboutImg = "https://content.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-I8h9YCVXqe.jpg?imwidth=438.6666666666667";

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const t = TRANSLATIONS[language];

  const credentialsEn = [
    { label: "M.B.B.S / Clinical Medicine Specialist", desc: "Expert physiological care with deep medicinal mastery" },
    { label: "Post Graduate Diploma in Diabetology", desc: "Specialist hormone and glycemic profile management" },
    { label: "12+ Years Clinical Experience", desc: "Successfully consulted complex metabolic disorders" },
    { label: "Expert Consultant at Medcure Healthcare", desc: "Providing premium care in the heart of Jwalapur" },
  ];

  const credentialsHi = [
    { label: "एम.बी.बी.एस / क्लिनिकल मेडिसिन विशेषज्ञ", desc: "गहरी औषधीय विशेषज्ञता के साथ कुशल शारीरिक देखभाल।" },
    { label: "डायबेटोलॉजी में पोस्ट ग्रेजुएट डिप्लोमा", desc: "विशेषज्ञ हार्मोन और ग्लाइसेमिक प्रोफाइल प्रबंधन।" },
    { label: "12+ वर्षों का नैदानिक अनुभव", desc: "जटिल चयापचय विकारों का सफलतापूर्वक परामर्श दिया।" },
    { label: "मेडक्योर हेल्थकेयर में प्रमुख सलाहकार", desc: "ज्वालापुर के केंद्र में प्रीमियम देखभाल प्रदान करना।" },
  ];

  const credentials = language === 'en' ? credentialsEn : credentialsHi;

  return (
    <section id="about" className="py-24 bg-slate-50 border-t border-gray-100 relative overflow-hidden">
      {/* Background Mesh Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-100 rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Detailed Image / Custom Card Left */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-xl"
              id="about-image-card"
            >
              <img
                src={doctorAboutImg}
                alt="Clinic Consultation Environment"
                className="w-full object-cover h-[350px] sm:h-[480px] hover:scale-105 transition-transform duration-700 hover:rotate-1"
                referrerPolicy="no-referrer"
              />
              
              {/* Glass overlay badge on clinical setup */}
              <div id="about-clinic-badge" className="absolute bottom-4 left-4 right-4 bg-white/40 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-lg">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Stethoscope size={20} />
                  </div>
                  <div>
                    <h5 className="font-sans font-bold text-sm text-gray-950">Medcure Diagnostics Suite</h5>
                    <p className="text-xs text-gray-500 font-medium">{language === 'en' ? 'Shri Ram Chowk, Jwalapur, Haridwar' : 'श्री राम चौक, ज्वालापुर, हरिद्वार'}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Float trust box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="absolute -top-6 -right-4 bg-gradient-to-br from-teal-500/80 to-emerald-650/80 backdrop-blur-md text-white p-5 rounded-2xl shadow-xl hidden sm:block max-w-[170px] border border-white/20"
            >
              <p className="text-3xl font-black mb-0.5 leading-none">100%</p>
              <p className="text-xs font-sans font-bold uppercase tracking-wider text-teal-50/90">{language === 'en' ? 'Patient Trust' : 'मरीजों का विश्वास'}</p>
              <div className="w-8 h-1 bg-white/30 rounded-full my-2" />
              <p className="text-[10px] text-teal-100 font-medium leading-normal">
                {language === 'en' ? 'Top-class medication and friendly behaviour.' : 'सर्वोत्तम दवाएं और स्नेहपूर्ण व्यवहार।'}
              </p>
            </motion.div>
          </div>

          {/* Right Text details on Doctor Mohit Verma */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-sans font-black tracking-widest text-teal-600 uppercase block">{language === 'en' ? 'MEET THE PHYSICIAN' : 'चिकित्सक से मिलें'}</span>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-gray-900 leading-tight" id="about-title">
                {t.aboutTitle}
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mt-2" />
            </div>

            {/* Dynamic Bio Description */}
            <div className="text-gray-600 leading-relaxed font-sans space-y-4 text-base" id="about-description">
              <p>
                {language === 'en' ? (
                  <>
                    <strong>Dr. Mohit Verma</strong> is a highly respected, patient-centered <strong>Diabetologist & General Physician</strong> practicing at Medcure Healthcare in Jwalapur, Haridwar. Dedicated to offering state-of-the-art diagnostic and recovery paths, Dr. Verma focuses heavily on evidence-based healthcare. His holistic philosophy helps patients achieve high blood-sugar reversal indices rather than just relying on pills.
                  </>
                ) : (
                  <>
                    <strong>डॉ॰ मोहित वर्मा</strong> एक अत्यधिक सम्मानित और मरीज-केंद्रित <strong>मधुमेह विशेषज्ञ और जनरल फिजिशियन</strong> हैं जो मेडक्योर हेल्थकेयर, ज्वालापुर, हरिद्वार में प्रैक्टिस करते हैं। अत्याधुनिक नैदानिक और स्वास्थ्य लाभ के मार्ग प्रदान करने के लिए समर्पित, डॉ. वर्मा साक्ष्य-आधारित चिकित्सा विज्ञान पर भारी ध्यान केंद्रित करते हैं। उनकी समग्र थेरेपी रोगियों को केवल गोलियों पर निर्भर रहने के बजाय उच्च ब्लड-शुगर रिवर्सल इंडेक्स प्राप्त करने में मदद करती है।
                  </>
                )}
              </p>
              <p>
                {language === 'en' ? (
                  <>
                    With active expertise in managing complex <strong>lifestyle-onset disorders, high BP, thyroid dysfunctions, Dengue, seasonal viral illnesses, and geriatric vulnerabilities</strong>, he acts as a dependable companion for absolute family health. Known across Haridwar for his calm counseling style, he takes ample time to evaluate patients with detail.
                  </>
                ) : (
                  <>
                    जटिल <strong>जीवनशैली जनित विकारों, उच्च रक्तचाप, थायराइड की समस्याओं, डेंगू, मौसमी वायरल बीमारियों और बुजुर्गों की सामान्य कमजोरी</strong> के प्रबंधन में सक्रिय विशेषज्ञता के साथ, वे समग्र पारिवारिक स्वास्थ्य के लिए एक विश्वसनीय मार्गदर्शक के रूप में कार्य करते हैं। अपने शांत परामर्श स्वभाव के लिए हरिद्वार में पहचाने जाने वाले, वे मरीजों का विस्तार से मूल्यांकन करने में पर्याप्त समय लेते हैं।
                  </>
                )}
              </p>
            </div>

            {/* Expertise highlight bubbles */}
            <div className="grid grid-cols-2 gap-3" id="about-highlights-grid">
              <div className="flex items-center gap-2 px-3 py-2 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-xs sm:text-sm font-semibold text-gray-800 shadow-xs">
                <Heart size={16} className="text-red-500 shrink-0" />
                <span>{language === 'en' ? 'Hypertension Control' : 'उच्च रक्तचाप नियंत्रण'}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-xs sm:text-sm font-semibold text-gray-800 shadow-xs">
                <Sparkles size={16} className="text-teal-600 shrink-0" />
                <span>{language === 'en' ? 'Diabetes Reversals' : 'मधुमेह रिवर्सल'}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-xs sm:text-sm font-semibold text-gray-800 shadow-xs">
                <ShieldAlert size={16} className="text-amber-600 shrink-0" />
                <span>{language === 'en' ? 'Thyroid Balancing' : 'थायराइड संतुलन'}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-xs sm:text-sm font-semibold text-gray-800 shadow-xs">
                <Stethoscope size={16} className="text-indigo-600 shrink-0" />
                <span>{language === 'en' ? 'Geriatrics & Elder Care' : 'बुजुर्गों की देखभाल'}</span>
              </div>
            </div>

            {/* List credentials with descriptions */}
            <div className="pt-4 border-t border-gray-100 font-sans space-y-4" id="about-credentials-list">
              <h4 className="font-bold text-sm text-gray-900 tracking-wider uppercase mb-3 flex items-center gap-2.5">
                <BookOpen size={16} className="text-blue-600" />
                <span>{language === 'en' ? 'QUALIFICATIONS & MASTERY' : 'योग्यता और विशेषज्ञता'}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {credentials.map((cred, i) => (
                  <div key={i} className="flex gap-3 items-start group">
                    <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <Award size={14} />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">{cred.label}</p>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">{cred.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
