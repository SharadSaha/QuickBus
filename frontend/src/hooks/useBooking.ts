import { useBookingContext } from '../context/BookingContext';

export const useBooking = () => {
  const ctx = useBookingContext();
  return ctx;
};
