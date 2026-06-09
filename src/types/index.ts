export interface BikeColor {
  name: string;
  hex: string;
}

export interface BikeSpecs {
  range: number;
  topSpeed: number;
  motor: string;
  battery: string;
  chargingTime: number;
  weight: number;
  payload: number;
  brakes: string;
  suspension: string;
  display: string;
  connectivity: string[];
  modes: string[];
}

export interface Bike {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  images: string[];
  video?: string;
  colors: BikeColor[];
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED';
  specs: BikeSpecs;
  features: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  category: 'commuter' | 'mountain' | 'performance' | 'cargo';
  description: string;
}

export interface Review {
  id: string;
  bikeId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
  city: string;
}

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  type: 'fast' | 'standard';
  slots: number;
  available: number;
  hours: string;
  city: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
}

export interface EMIConfig {
  price: number;
  downPayment: number;
  tenure: number;
  interestRate: number;
}

export interface WishlistItem {
  bikeId: string;
  addedAt: string;
}

export interface CompareItem {
  bikeId: string;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  city: string;
  bikeId: string;
  date: string;
  message?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
