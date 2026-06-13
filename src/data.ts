import { Specialty, Review, FAQItem, ClinicStat, GalleryItem } from './types';

export const CLINIC_INFO = {
  nameEn: "Medcure Healthcare",
  nameHi: "मेडक्योर हेल्थकेयर",
  doctorEn: "Dr. Mohit Verma",
  doctorHi: "डॉ॰ मोहित वर्मा",
  specializationEn: "Diabetologist & General Physician",
  specializationHi: "मधुमेह विशेषज्ञ एवं जनरल फिजिशियन",
  addressEn: "Shri Ram Chowk, near Rail Police Chowki, Jwalapur, Haridwar, Uttarakhand – 249407",
  addressHi: "श्री राम चौक, रेलवे पुलिस चौकी के पास, ज्वालापुर, हरिद्वार, उत्तराखंड - 249407",
  phone: "081262 79012",
  phoneDisplay: "081262 79012",
  rating: 4.9,
  reviewsCount: "250+",
  timingsEn: "Monday to Sunday: 10:00 AM – 9:00 PM",
  timingsHi: "सोमवार से रविवार: सुबह 10:00 बजे से रात 9:00 बजे तक",
  emergencyPhone: "081262 79012",
  whatsappNumber: "+918126279012",
  gmapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3457.7336214150534!2d78.0963351!3d29.9295551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390947ade8ea499b%3A0xc6cda9f9ecef8099!2sShri%20Ram%20Chowk%2C%20Jwalapur%2C%20Haridwar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const CLINIC_STATS: ClinicStat[] = [
  {
    value: "4.9★",
    labelEn: "Google Rating",
    labelHi: "गूगल रेटिंग",
    descEn: "Top-rated care",
    descHi: "सर्वोत्तम रेटिंग वाली देखभाल"
  },
  {
    value: "250+",
    labelEn: "Patient Reviews",
    labelHi: "मरीज समीक्षाएं",
    descEn: "Verified testimonies",
    descHi: "सत्यापित समीक्षाएं"
  },
  {
    value: "12+",
    labelEn: "Years Practice",
    labelHi: "वर्षों का अनुभव",
    descEn: "Clinical expertise",
    descHi: "चिकित्सीय विशेषज्ञता"
  },
  {
    value: "10k+",
    labelEn: "Happy Patients",
    labelHi: "संतुष्ट मरीज",
    descEn: "Treated successfully",
    descHi: "सफलतापूर्वक इलाज"
  }
];

export const SPECIALTIES: Specialty[] = [
  {
    id: "diabetes",
    titleEn: "Diabetes Treatment",
    titleHi: "मधुमेह उपचार",
    iconName: "Activity",
    descriptionEn: "Comprehensive diagnostics and specialized therapies for Type 1 and Type 2 diabetes control.",
    descriptionHi: "टाइप 1 और टाइप 2 मधुमेह नियंत्रण के लिए व्यापक निदान और विशेष उपचार।",
    longDescriptionEn: "Effective diabetes management involves standard blood sugar tracking, specialized medical therapies, customized clinical nutrition support, and healthy lifestyle changes to prevent secondary organ complications.",
    longDescriptionHi: "प्रभावी मधुमेह प्रबंधन में माध्यमिक अंग जटिलताओं को रोकने के लिए मानक रक्त शर्करा ट्रैकिंग, विशेष चिकित्सा उपचार, अनुकूलित पोषण सहायता और स्वस्थ जीवन शैली में बदलाव शामिल हैं।"
  },
  {
    id: "blood_sugar",
    titleEn: "Blood Sugar Management",
    titleHi: "ब्लड शुगर प्रबंधन",
    iconName: "TrendingDown",
    descriptionEn: "Continuous glucose monitoring, target tracking, and personalized counseling.",
    descriptionHi: "लगातार ग्लूकोज की निगरानी, ​​टारगेट ट्रैकिंग और व्यक्तिगत परामर्श।",
    longDescriptionEn: "We help reduce sugar fluctuations using the latest guidelines, supporting dietary modifications, active tracking records, and weight loss support.",
    longDescriptionHi: "हम नवीनतम दिशा-निर्देशों का उपयोग करके रक्त शर्करा के उतार-चढ़ाव को कम करने में मदद करते हैं, जिसमें आहार संशोधन, सक्रिय ट्रैकिंग रिकॉर्ड और वजन घटाने में सहायता शामिल है।"
  },
  {
    id: "high_bp",
    titleEn: "High BP Treatment",
    titleHi: "उच्च रक्तचाप उपचार",
    iconName: "Heart",
    descriptionEn: "Diagnosis and care plans for hypertension and secondary cardiovascular prevention.",
    descriptionHi: "उच्च रक्तचाप और माध्यमिक हृदय रोग की रोकथाम के लिए निदान और देखभाल योजनाएं।",
    longDescriptionEn: "Hypertension (High Blood Pressure) requires clinical surveillance. Our team designs medical treatments, salt-controlled meal charts, and stress management guidelines.",
    longDescriptionHi: "उच्च रक्तचाप के लिए नैदानिक निगरानी की आवश्यकता होती है। हमारी टीम चिकित्सा उपचार, नमक-नियंत्रित भोजन चार्ट और तनाव प्रबंधन निर्देश तैयार करती है।"
  },
  {
    id: "thyroid",
    titleEn: "Thyroid Disorders",
    titleHi: "थायराइड विकार",
    iconName: "ShieldAlert",
    descriptionEn: "Expert diagnosis and hormone management for hypothyroidism, hyperthyroidism, and goiters.",
    descriptionHi: "हाइपोथायरायडिज्म, हाइपरथायरायडिज्म और घेंघा के लिए विशेषज्ञ निदान और हार्मोन प्रबंधन।",
    longDescriptionEn: "Thyroid gland issues affect metabolism and energy. We provide precise medical doses of hormones and periodic surveillance of thyroid profiles.",
    longDescriptionHi: "थायराइड ग्रंथि की समस्याएं चयापचय और ऊर्जा को प्रभावित करती हैं। हम थाइराइड प्रोफाइल की समय-समय पर जांच और हार्मोन की सटीक खुराक प्रदान करते हैं।"
  },
  {
    id: "fever_infection",
    titleEn: "Fever & Infection Treatment",
    titleHi: "बुखार और संक्रमण उपचार",
    iconName: "Thermometer",
    descriptionEn: "Care for dengue, typhoid, malaria, viral fever, cold, seasonal and bacterial infections.",
    descriptionHi: "डेंगू, टाइफाइड, मलेरिया, वायरल बुखार, सर्दी, मौसमी और बैक्टीरिया जनित संक्रमणों का इलाज।",
    longDescriptionEn: "Comprehensive therapy of general and advanced infections. Focused diagnosis, hydration plans, and symptom control protect patients from secondary issues.",
    longDescriptionHi: "सामान्य और उन्नत संक्रमणों की व्यापक चिकित्सा। केंद्रित निदान, जलयोजन (हाइड्रेशन) योजनाएं और लक्षण नियंत्रण मरीजों को माध्यमिक समस्याओं से बचाते हैं।"
  },
  {
    id: "general_checkup",
    titleEn: "General Health Checkup",
    titleHi: "सामान्य स्वास्थ्य जांच",
    iconName: "UserCheck",
    descriptionEn: "Full body screening, organ function scans, and clinical risk evaluation.",
    descriptionHi: "पूर्ण शरीर की स्क्रीनिंग, अंग कार्य स्कैन और नैदानिक ​​जोखिम मूल्यांकन।",
    longDescriptionEn: "Routine tests of liver, kidneys, blood counts, and metabolic indicators to catch silent conditions early and build active resistance.",
    longDescriptionHi: "मौन बीमारियों को जल्दी पकड़ने और सक्रिय प्रतिरोधक क्षमता के निर्माण के लिए लीवर, किडनी, रक्त गणना और चयापचय संकेतकों का नियमित परीक्षण।"
  },
  {
    id: "lifestyle_disease",
    titleEn: "Lifestyle Disease Management",
    titleHi: "जीवनशैली रोगों का प्रबंधन",
    iconName: "FlameKindling",
    descriptionEn: "Reversal and stability plans for obesity, fatty liver, lipid disorders and metabolic syndrome.",
    descriptionHi: "मोटापा, फैटी लीवर, लिपिड विकार और चयापचय सिंड्रोम के लिए रिवर्सल और स्थिरता योजनाएं।",
    longDescriptionEn: "Modern lifestyle choices result in hidden challenges. We focus on natural physical adaptation, evidence-based pharmacology, and structural wellness habits.",
    longDescriptionHi: "आधुनिक जीवनशैली विकल्पों के परिणामस्वरूप छिपी हुई चुनौतियाँ पैदा होती हैं। हम प्राकृतिक शारीरिक अनुकूलन, साक्ष्य-आधारित दवा विज्ञान और कल्याण की आदतों पर ध्यान केंद्रित करते हैं।"
  },
  {
    id: "preventive_healthcare",
    titleEn: "Preventive Healthcare",
    titleHi: "निवारक स्वास्थ्य सेवा",
    iconName: "Sparkles",
    descriptionEn: "Proactive strategies, immunization counseling, and health optimization templates.",
    descriptionHi: "सक्रिय तकनीकें, प्रतिरक्षण परामर्श और स्वास्थ्य अनुकूलन के तरीके।",
    longDescriptionEn: "Prevention is better than cure. We offer professional assessments to identity hereditary predispositions and advice tailored vaccine protocols.",
    longDescriptionHi: "बचाव इलाज से बेहतर है। हम आनुवंशिक प्रवृत्तियों को पहचानने के लिए व्यावसायिक मूल्यांकन की पेशकश करते हैं और उचित टीका प्रोटोकॉल की सलाह देते हैं।"
  },
  {
    id: "elderly_care",
    titleEn: "Elderly Care (Geriatrics)",
    titleHi: "बुजुर्गों की देखभाल",
    iconName: "Compass",
    descriptionEn: "Gentle multi-symptom care for chronic joint pains, age-onset weak digestion, and memory issues.",
    descriptionHi: "जोड़ों के पुराने दर्द, उम्र के साथ कमजोर पाचन और याददाश्त की समस्याओं के लिए सौम्य बहु-लक्षण देखभाल।",
    longDescriptionEn: "Geriatric care requires patience and precision. We focus on poly-pharmacy management (reducing excess pills), joint flexibility support, and cognitive vitality.",
    longDescriptionHi: "बुजुर्गों की देखभाल के लिए धैर्य और सटीकता की आवश्यकता होती है। हम पॉली-फार्मेसी प्रबंधन (अतिरिक्त गोलियों को कम करना), संयुक्त लचीलेपन और मानसिक जीवन शक्ति पर ध्यान केंद्रित करते हैं।"
  },
  {
    id: "routine_consultation",
    titleEn: "Routine Consultation",
    titleHi: "नियमित परामर्श",
    iconName: "Stethoscope",
    descriptionEn: "Diagnosis of minor ailments, prescription renewals, and regular recovery evaluations.",
    descriptionHi: "छोटी-मोटी बीमारियों का निदान, पुरानी पर्चियों को रिन्यू करना और नियमित स्वास्थ्य मूल्यांकन।",
    longDescriptionEn: "Immediate guidance for day-to-day healthcare doubts, prescription refilling, clinical checkups, and steady medical follow-ups.",
    longDescriptionHi: "दिन-प्रतिदिन के स्वास्थ्य शंकाओं के लिए तत्काल मार्गदर्शन, पर्चे भरना, नैदानिक ​​जांच और स्थिर अनुवर्ती चिकित्सा सेवाएं।"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "reviews",
    titleEn: "250+ Positive Reviews",
    titleHi: "250+ सकारात्मक समीक्षाएं",
    descEn: "Deeply appreciated and recommended by local residents for warm-hearted treatments.",
    descHi: "सहृदय उपचार के लिए स्थानीय निवासियों द्वारा गहराई से सराहना और सिफारिश की गई।"
  },
  {
    id: "experience",
    titleEn: "Experienced Doctor",
    titleHi: "अनुभवी चिकित्सक",
    descEn: "Over a decade of treating complicated endocrine and metabolic diseases.",
    descHi: "जटिल एंडोक्राइन और चयापचय रोगों के इलाज में एक दशक से अधिक का अनुभव।"
  },
  {
    id: "affordable",
    titleEn: "Affordable Consultation",
    titleHi: "किफायती परामर्श",
    descEn: "Premium clinical experience at moderate prices, accessible to every family.",
    descHi: "मध्यम कीमतों पर प्रीमियम नैदानिक अनुभव, हर परिवार की पहुंच में।"
  },
  {
    id: "modern",
    titleEn: "Modern Healthcare Approach",
    titleHi: "आधुनिक स्वास्थ्य दृष्टिकोण",
    descEn: "Integrating digital monitoring platforms and clinical wisdom for better patient records.",
    descHi: "बेहतर रोगी रिकॉर्ड के लिए डिजिटल निगरानी प्लेटफॉर्म और नैदानिक बुद्धिमत्ता का एकीकरण।"
  },
  {
    id: "personalized",
    titleEn: "Personalized Treatment",
    titleHi: "व्यक्तिगत उपचार",
    descEn: "Every medical protocol is tailored to your unique clinical tests and lifestyle rhythm.",
    descHi: "प्रत्येक चिकित्सा प्रोटोकॉल आपके अद्वितीय नैदानिक परीक्षणों और जीवनशैली की लय के अनुरूप है।"
  },
  {
    id: "easy_booking",
    titleEn: "Easy Appointment Booking",
    titleHi: "आसान अपॉइंटमेंट बुकिंग",
    descEn: "Skip the waiting line. Book online, via call, or WhatsApp instantly.",
    descHi: "प्रतीक्षा रेखा छोड़ें। तुरंत ऑनलाइन, कॉल या व्हाट्सएप के माध्यम से बुक करें।"
  },
  {
    id: "location",
    titleEn: "Convenient Haridwar Location",
    titleHi: "सुविधाजनक हरिद्वार स्थान",
    descEn: "Situated exactly at Shri Ram Chowk, easily reachable from any side of Haridwar.",
    descHi: "श्री राम चौक पर स्थित, हरिद्वार के किसी भी हिस्से से आसानी से पहुंचा जा सकता है।"
  },
  {
    id: "environment",
    titleEn: "Friendly Clinic Environment",
    titleHi: "अनुकूल क्लिनिक वातावरण",
    descEn: "Hygienic rooms, cozy seats, polite staff, and short wait times for absolute peace of mind.",
    descHi: "पूर्ण मानसिक शांति के लिए स्वच्छ कमरे, आरामदायक सीटें, विनम्र स्टाफ और कम प्रतीक्षा समय।"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    author: "Rahul Sharma",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    date: "2 weeks ago",
    textEn: "Excellent diabetes consultation and caring nature. My fasting sugar was 220, now controlled down to 105 under Dr. Mohit's direct routine observation. He spent ample time explaining the medicines and custom diet plan.",
    textHi: "उत्कृष्ट मधुमेह परामर्श और देखभाल करने वाला स्वभाव। डॉ. मोहित की प्रत्यक्ष देखरेख में मेरा फास्टिंग शुगर 220 से घटकर 105 पर नियंत्रित हो गया है। उन्होंने दवाओं और खानपान के अनुकूलन को समझाने में पर्याप्त समय दिया।",
    verified: true,
  },
  {
    id: "rev2",
    author: "Amit Chaudhary",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    date: "1 month ago",
    textEn: "Very experienced and polite doctor. Unlike others, Dr. Mohit Verma handles patients with maximum peace and explains general hygiene. He does not recommend unnecessary routine medical tests, which is very honest.",
    textHi: "बहुत अनुभवी और विनम्र डॉक्टर। दूसरों के विपरीत, डॉ. मोहित वर्मा पूरी शांति के साथ रोगियों को संभालते हैं और सामान्य स्वच्छता समझाते हैं। वे अनावश्यक मेडिकल परीक्षणों की सिफारिश नहीं करते हैं, जो बहुत ईमानदारी की बात है।",
    verified: true,
  },
  {
    id: "rev3",
    author: "Preeti Dev",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    date: "3 weeks ago",
    textEn: "Best physician in Jwalapur. Highly recommended for diabetes treatment. My father's high BP and fluctuating sugar was diagnosed cleanly here. The clinic staff is also extremely dedicated.",
    textHi: "ज्वालापुर के सबसे अच्छे फिजिशियन। मधुमेह के इलाज के लिए अत्यधिक अनुशंसित। मेरे पिता के उच्च रक्तचाप और शर्करा के उतार-चढ़ाव का यहाँ अच्छी तरह से निदान किया गया था। क्लिनिक स्टाफ भी बेहद समर्पित है।",
    verified: true,
  },
  {
    id: "rev4",
    author: "Sanjay Kumar",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    date: "2 months ago",
    textEn: "Highly recommended for diabetes treatment. Dr Mohit Verma is very practical. He teaches easy-to-do physical exercise models alongside prescribing minimal and effective dosages.",
    textHi: "मधुमेह के उपचार के लिए अत्यधिक अनुकूलित सलाह। डॉ मोहित वर्मा बहुत व्यावहारिक हैं। वे न्यूनतम और प्रभावी खुराक देने के साथ-साथ करने में आसान शारीरिक व्यायाम मॉडल भी सिखाते हैं।",
    verified: true,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    titleEn: "Dr. Mohit Verma - General Physician & Diabetologist",
    titleHi: "डॉ. मोहित वर्मा - वरिष्ठ फिजिशियन एवं डायबिटीज विशेषज्ञ",
    descriptionEn: "Consultation and clinics at Shri Ram Chowk, Jwalapur, Haridwar.",
    descriptionHi: "श्री राम चौक, ज्वालापुर, हरिद्वार में परामर्श और क्लीनिक संचालन।",
    imageUrl: "https://content.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-nzviVAocen.jpg?imwidth=438.6666666666667",
    isGenerated: false
  },
  {
    id: "g2",
    titleEn: "Medcure Clinic Consultation Area",
    titleHi: "मेडक्योर क्लिनिक परामर्श क्षेत्र",
    descriptionEn: "Modern healthcare consultation environment designed for patients' comfort.",
    descriptionHi: "मरीजों की सुविधा के लिए तैयार किया गया आधुनिक स्वास्थ्य परामर्श वातावरण।",
    imageUrl: "https://images.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-VvcM1tHajH.jpg",
    isGenerated: false
  },
  {
    id: "g3",
    titleEn: "Medcure Clinic Entrance & Billboard",
    titleHi: "मेडक्योर क्लिनिक प्रवेश द्वार और बोर्ड",
    descriptionEn: "Highly visible signage at Shri Ram Chowk, Jwalapur to guide visiting patients.",
    descriptionHi: "आने वाले मरीजों के मार्गदर्शन के लिए श्री राम चौक, ज्वालापुर में स्थापित स्पष्ट बोर्ड और प्रवेश द्वार।",
    imageUrl: "https://content.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-jQeukQ2WII.jpg?imwidth=438.6666666666667",
    isGenerated: false
  },
  {
    id: "g4",
    titleEn: "Medical Specialties & Clinical Board",
    titleHi: "चिकित्सा विशेषताएँ एवं क्लिनिकल बोर्ड",
    descriptionEn: "Detailed treatment options displayed elegantly near the reception area for patients.",
    descriptionHi: "मरीजों के मार्गदर्शन के लिए रिसेप्शन के पास प्रदर्शित विस्तृत उपचार विकल्प।",
    imageUrl: "https://content.jdmagicbox.com/v2/comp/haridwar/r7/9999p1334.1334.240523031955.z9r7/catalogue/dr-mohit-verma-jwalapur-haridwar-general-physician-doctors-I8h9YCVXqe.jpg?imwidth=438.6666666666667",
    isGenerated: false
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    questionEn: "What diseases does Dr. Mohit Verma treat?",
    questionHi: "डॉ. मोहित वर्मा किन रोगों का इलाज करते हैं?",
    answerEn: "Dr. Mohit Verma is specialized as a Diabetologist & General Physician. He treats Type 1 & 2 Diabetes, High Blood Pressure (Hypertension), Thyroid disorders, Infectious illnesses (like Dengue, Typhoid, Malaria, viral fever), Lifestyle conditions, Liver/Kidney issues, and general routine age-onset physical symptoms.",
    answerHi: "डॉ. मोहित वर्मा मधुमेह विशेषज्ञ और जनरल फिजिशियन के रूप में विशेषज्ञता रखते हैं। वे टाइप 1 और 2 मधुमेह, उच्च रक्तचाप (हाइपरटेंशन), थायराइड विकार, संक्रामक रोगों (जैसे डेंगू, टाइफाइड, मलेरिया, वायरल बुखार), खराब जीवनशैली से जुड़े रोग, लीवर/किडनी की समस्याओं और सामान्य बुजुर्गों की रिकवरी का इलाज करते हैं।"
  },
  {
    id: "faq2",
    questionEn: "Is specialized diabetes treatment available?",
    questionHi: "क्या मधुमेह का विशेष उपचार उपलब्ध है?",
    answerEn: "Yes, focused high-quality diabetes treatment is the clinic's core domain. Dr. Mohit Verma provides lifestyle customization plans, continuous glucose tracking schedules, diabetic foot care diagnostics, customized nutrition patterns and medication plans based on current HbA1c screening levels.",
    answerHi: "हाँ, केंद्रित उच्च गुणवत्ता वाला मधुमेह उपचार इस क्लिनिक का मुख्य क्षेत्र है। डॉ. मोहित वर्मा वर्तमान HbA1c स्क्रीनिंग स्तरों के आधार पर जीवनशैली अनुकूलन योजनाएं, निरंतर ग्लूकोज ट्रैकिंग शेड्यूल, मधुमेह पैर (फुट) देखभाल, दैनिक पोषण संरचना और दवा योजनाएं प्रदान करते हैं।"
  },
  {
    id: "faq3",
    questionEn: "What are the consultation timings?",
    questionHi: "परामर्श का समय क्या है?",
    answerEn: "Medcure Healthcare is open Monday to Sunday, from 10:00 AM to 9:00 PM. We recommend calling before coming or reserving an online appointment to minimize your clinic wait-times.",
    answerHi: "मेडक्योर हेल्थकेयर सोमवार से रविवार, सुबह 10:00 बजे से रात 9:00 बजे तक खुला रहता है। क्लिनिक में प्रतीक्षा समय कम करने के लिए हम सलाह देते हैं कि आप आने से पहले कॉल करें या ऑनलाइन अपॉइंटमेंट बुक करें।"
  },
  {
    id: "faq4",
    questionEn: "Is online appointment booking available?",
    questionHi: "क्या ऑनलाइन अपॉइंटमेंट बुकिंग उपलब्ध है?",
    answerEn: "Yes, you can register an appointment slot via our website form, or click to book directly on WhatsApp or by a single call. Registration is free and simple.",
    answerHi: "हाँ, आप हमारी वेबसाइट के फॉर्म के माध्यम से अपॉइंटमेंट बुक कर सकते हैं, या सीधे व्हाट्सएप पर या एक कॉल के माध्यम से बुकिंग करने के लिए क्लिक कर सकते हैं। पंजीकरण निःशुल्क और अत्यंत सरल है।"
  },
  {
    id: "faq5",
    questionEn: "Where is the clinic located in Jwalapur?",
    questionHi: "ज्वालापुर में क्लिनिक कहाँ स्थित है?",
    answerEn: "The clinic, Medcure Healthcare, is located exactly at Shri Ram Chowk, close to the Rail Police Chowki, in Jwalapur, Haridwar, Uttarakhand - 249407. It is easily reachable with auto-rickshaws and has parking slots.",
    answerHi: "क्लिनिक, मेडक्योर हेल्थकेयर, उत्तराखंड के हरिद्वार के ज्वालापुर क्षेत्र में रेलवे पुलिस चौकी के पास, श्री राम चौक पर स्थित है। यहाँ ऑटो-रिक्शा द्वारा आसानी से पहुँचा जा सकता है और पार्किंग की पर्याप्त जगह है।"
  },
  {
    id: "faq6",
    questionEn: "Is emergency consultation available?",
    questionHi: "क्या आपातकालीन परामर्श उपलब्ध है?",
    answerEn: "For severe critical medical conditions, patients should visit the hospital immediately. However, for urgent outpatient services, general physical pain, or hyper-glycemic state checks during clinical hours, Dr. Mohit Verma can be reached instantly on 081262 79012.",
    answerHi: "गंभीर महत्वपूर्ण चिकित्सा स्थितियों के लिए, मरीजों को तुरंत बड़े अस्पताल जाना चाहिए। हालांकि, क्लिनिक के घंटों के दौरान तत्काल ओपीडी परामर्श, सामान्य शारीरिक दर्द, या ब्लड शुगर के बहुत अधिक बढ़ने जैसी जांचों के लिए डॉ. मोहित वर्मा से 081262 79012 पर तुरंत संपर्क किया जा सकता है।"
  }
];

export const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navAbout: "About Dr. Mohit",
    navSpecialties: "Specialties",
    navWhyUs: "Why Choose Us",
    navReviews: "Reviews",
    navGallery: "Gallery",
    navFaq: "FAQ",
    navBookBtn: "Book Appointment",
    emergencyBanner: "🚨 EMERGENCY CARE & URGENT CONSULTATION CALL: +91 81262 79012",
    heroTitle: "Expert Diabetes & General Healthcare in Haridwar",
    heroSubtitle: "Trusted by 250+ patients with 4.9★ Google Rating. Step into a healthier, balanced lifestyle today.",
    callNow: "Call Now",
    getDirections: "Get Directions",
    bookSuccess: "Your appointment request has been recorded! We'll call you back to confirm shortly.",
    btnSubmit: "Confirm Booking",
    btnWhatsApp: "WhatsApp Consultation",
    instantCall: "Instant Call Support",
    contactDetails: "Contact Details",
    clinicTimings: "Clinic Timings",
    quickLinks: "Quick Links",
    allRightsReserved: "All rights reserved. Professional practices aligned with premium healthcare guidelines.",
    searchPlaceholder: "Search services...",
    learnMore: "Learn More",
    close: "Close",
    reviewsSummary: "Google Patients Reviews Summary",
    writeReview: "Write regular Google Review",
    verifiedPatient: "Verified Clinic Patient",
    reviewsCountLabel: "Google Reviews",
    ratingOutOf: "out of 5",
    languages: "Languages Offered: English, Hindi",
    experienceLabel: "Expert General Physician",
    phoneText: "Phone No.",
    addressText: "Address",
    hourAllWeek: "Mon—Sun: 10 AM — 9 PM",
    aboutTitle: "About Dr. Mohit Verma",
    specialtiesTitle: 'Specialties & Health Services',
    whyUsTitle: "Why Choose Medcure Healthcare",
    whyUsSubtitle: "Delivering clinical excellence with deep human compassion to Haridwar residents",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Find instant answers to common medical and visit questions",
    galleryTitle: "Our Clinic & Facilities",
    gallerySubtitle: "Modern infrastructure built for supreme hygiene and client ease",
  },
  hi: {
    navHome: "मुख्य पृष्ठ",
    navAbout: "डॉ. मोहित के बारे में",
    navSpecialties: "विशेषज्ञताएं",
    navWhyUs: "हमें क्यों चुनें",
    navReviews: "समीक्षाएं",
    navGallery: "गैलरी",
    navFaq: "सवाल-जवाब",
    navBookBtn: "अपॉइंटमेंट बुक करें",
    emergencyBanner: "🚨 आपातकालीन चिकित्सा और तत्काल परामर्श के लिए कॉल करें: +91 81262 79012",
    heroTitle: "हरिद्वार में विशेषज्ञ मधुमेह और सामान्य स्वास्थ्य देखभाल",
    heroSubtitle: "250+ मरीजों द्वारा 4.9★ गूगल रेटिंग के साथ विश्वसनीय। आज ही एक स्वस्थ, संतुलित जीवनशैली अपनाएं।",
    callNow: "अभी कॉल करें",
    getDirections: "दिशा-निर्देश प्राप्त करें",
    bookSuccess: "आपका अपॉइंटमेंट अनुरोध दर्ज कर लिया गया है! हम पुष्टि के लिए जल्द ही आपसे संपर्क करेंगे।",
    btnSubmit: "बुकिंग की पुष्टि करें",
    btnWhatsApp: "व्हाट्सएप परामर्श",
    instantCall: "तत्काल कॉल सहायता",
    contactDetails: "संपर्क विवरणी",
    clinicTimings: "क्लिनिक का समय",
    quickLinks: "त्वरित लिंक्स",
    allRightsReserved: "सर्वाधिकार सुरक्षित। प्रीमियम स्वास्थ्य सेवा दिशानिर्देशों के अनुरूप चिकित्सा पद्धति।",
    searchPlaceholder: "सेवाएं खोजें...",
    learnMore: "अधिक जानें",
    close: "बंद करें",
    reviewsSummary: "गूगल मरीजों की समीक्षाएं",
    writeReview: "गूगल पर समीक्षा लिखें",
    verifiedPatient: "सत्यापित क्लिनिक मरीज",
    reviewsCountLabel: "गूगल समीक्षाएं",
    ratingOutOf: "5 में से",
    languages: "उपलब्ध भाषाएँ: अंग्रेजी, हिंदी",
    experienceLabel: "विशेषज्ञ जनरल फिजिशियन",
    phoneText: "फोन नंबर",
    addressText: "पता",
    hourAllWeek: "सोमवार—रविवार: सुबह 10 बजे — रात 9 बजे",
    aboutTitle: "डॉ॰ मोहित वर्मा के बारे में",
    specialtiesTitle: "विशेषज्ञताएं और स्वास्थ्य सेवाएं",
    whyUsTitle: "मेडक्योर हेल्थकेयर क्यों चुनें?",
    whyUsSubtitle: "हरिद्वार के निवासियों को गहरी मानवीय संवेदना के साथ नैदानिक उत्कृष्टता प्रदान करना",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    faqSubtitle: "सामान्य चिकित्सा और यात्रा संबंधी प्रश्नों के त्वरित उत्तर प्राप्त करें",
    galleryTitle: "हमारा क्लिनिक और सुविधाएं",
    gallerySubtitle: "सर्वोच्च स्वच्छता और रोगी की सुविधा के लिए निर्मित आधुनिक बुनियादी ढांचा",
  }
};
