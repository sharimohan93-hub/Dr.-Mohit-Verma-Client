export type Language = 'en' | 'hi';

export interface Specialty {
  id: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  longDescriptionEn: string;
  longDescriptionHi: string;
  iconName: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  textEn: string;
  textHi: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  phoneNumber: string;
  age: number;
  problem: string;
  date: string;
  timeSlot: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: string;
}

export interface ClinicStat {
  value: string;
  labelEn: string;
  labelHi: string;
  descEn: string;
  descHi: string;
}

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  isGenerated?: boolean;
  key?: string;
  imageUrl?: string;
  is360?: boolean;
}
