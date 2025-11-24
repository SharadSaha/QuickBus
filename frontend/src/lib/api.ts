import axios from 'axios';
import { Bus } from '../types/bus';
import { Booking, PassengerInfo } from '../types/booking';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: false
});

export const fetchBuses = async (from: string, to: string, date: string): Promise<Bus[]> => {
  const res = await api.get('/buses', { params: { from, to, date } });
  return res.data.data || res.data;
};

export const fetchBusSeatLayout = async (busId: string) => {
  const res = await api.get(`/buses/${busId}/seat-layout`);
  return res.data.data || res.data;
};

export const fetchBus = async (busId: string) => {
  const res = await api.get(`/buses/${busId}`);
  return res.data.data || res.data;
};

export const createBooking = async (params: {
  busId: string;
  seats: string[];
  userInfo: PassengerInfo;
  amount: number;
  userEmail: string;
  couponCode?: string;
  travelDate?: string;
}): Promise<Booking> => {
  const res = await api.post('/booking', params);
  return res.data.data || res.data;
};

export const fetchBookings = async (userEmail: string): Promise<Booking[]> => {
  const res = await api.get('/booking', { params: { userEmail } });
  return res.data.data || res.data;
};
