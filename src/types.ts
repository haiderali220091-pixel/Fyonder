export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
  icon: string;
}

export interface WhyValue {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  details: string;
  icon: string;
}

export interface Statistic {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  photoUrl: string;
  email: string;
  phone: string;
  linkedin?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  rating: number;
  feedback: string;
  photoUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ConsultationSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  submittedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
