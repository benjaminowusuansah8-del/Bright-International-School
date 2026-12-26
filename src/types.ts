export type RouteId =
  | 'home'
  | 'about'
  | 'academics'
  | 'nursery'
  | 'primary'
  | 'jhs'
  | 'future-learning'
  | 'admissions'
  | 'school-life'
  | 'news'
  | 'contact'
  | 'portal';

export type ProgrammeId = 'nursery' | 'primary' | 'jhs';

export interface SchoolContactInfo {
  addressLine: string;
  landmarkNote: string;
  cityRegion: string;
  phoneDisplay: string;
  emailDisplay: string;
  whatsappNumber: string; // Digits only (e.g. 233XXXXXXXXX) when officially supplied
  officeHours: string;
  postalAddress: string;
}

export interface ProgrammeInfo {
  id: ProgrammeId;
  name: string;
  shortLabel: string;
  ageRange: string;
  tagline: string;
  overview: string;
  approach: string;
  image: string;
  imageAlt: string;
  curriculumNote: string;
  schoolHours: string;
  subjects: string[];
  activities: string[];
  skillsDeveloped: string[];
  resources: { title: string; status: string; note: string }[];
}

export interface FutureLearningArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  focusPoints: string[];
  status: 'Proposed Learning Area' | 'Confirmed Active' | 'Planned Pilot';
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Announcement' | 'Academics' | 'Community' | 'Admissions';
  date: string;
  summary: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  category: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Nursery' | 'Primary' | 'JHS' | 'STEM & Learning' | 'Sports & Life';
  caption: string;
  image: string;
  alt: string;
  isIllustrativePlaceholder: boolean;
}

export interface ClubItem {
  id: string;
  name: string;
  level: string;
  description: string;
  status: string;
}

export interface TestimonialSlot {
  id: string;
  roleLabel: string;
  quote: string;
  parentName: string;
  verified: boolean;
}

export interface SchoolValue {
  id: string;
  title: string;
  description: string;
}

export interface SchoolContent {
  schoolName: string;
  motto: string;
  establishedNote: string;
  welcomeHeadline: string;
  welcomeBody: string[];
  vision: string;
  mission: string;
  values: SchoolValue[];
  headteacherName: string;
  headteacherTitle: string;
  headteacherMessage: string[];
  contact: SchoolContactInfo;
  programmes: ProgrammeInfo[];
  futureLearningAreas: FutureLearningArea[];
  news: NewsItem[];
  events: EventItem[];
  clubs: ClubItem[];
  testimonials: TestimonialSlot[];
  gallery: GalleryItem[];
}

export interface AdmissionEnquiry {
  id: string;
  submittedAt: string;
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  intendedClass: string;
  preferredAcademicYear: string;
  notes: string;
  consentGiven: boolean;
}

export interface VisitEnquiry {
  id: string;
  submittedAt: string;
  parentName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  levelOfInterest: string;
  notes: string;
}

export interface ContactMessage {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
