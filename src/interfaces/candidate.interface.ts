export type PaymentStatus = 'free' | 'premium' | 'vip';

export interface Candidate {
  id: number;
  name: string;
  age: number;
  gender: string;
  location: {
    city: string;
    country: string;
  },
  interests: string[];
  diet: string;
  smoker: boolean;
  drinker: string;
  pets: string[];
  looking_for: string;
  preferred_age_range: [number, number];
  bio: string;
  payment_status: PaymentStatus;
  last_active: string;
  likes_received: number;
  likes_sent: number;
  matches: number;
  dates_gone_on: number;
}