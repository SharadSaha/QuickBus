import { Bus } from './bus';

export interface PassengerInfo {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Booking {
  bookingId: string;
  bus: Bus;
  seats: string[];
  amount: number;
  userInfo: PassengerInfo;
  status: 'confirmed' | 'pending' | 'failed';
  createdAt?: string;
  userEmail?: string;
  couponCode?: string;
  discount?: number;
  travelDate?: string;
}
