export type Language = 'en' | 'fa';

export interface Crane {
  id: string;
  title: string;
  type: 'mobile' | 'tower' | 'crawler' | 'overhead';
  condition: 'new' | 'used';
  listingType: 'sale' | 'rent';
  price: number;
  location: string;
  capacity: number; // tons
  weight: number; // tons
  boomLength: number; // meters
  brand: string;
  year: number;
  hours?: number;
  description: string;
  images: string[];
  ownerId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'dealer';
}

export interface Translation {
  [key: string]: {
    en: string;
    fa: string;
  };
}