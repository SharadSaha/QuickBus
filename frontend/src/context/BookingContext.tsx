import React, { createContext, useContext, useState } from 'react';
import { Booking, PassengerInfo } from '../types/booking';

interface BookingContextValue {
  selectedSeats: string[];
  setSelectedSeats: (seats: string[]) => void;
  passengerInfo: PassengerInfo;
  setPassengerInfo: (info: PassengerInfo) => void;
  booking?: Booking;
  setBooking: (booking: Booking | undefined) => void;
}

const defaultPassenger: PassengerInfo = { name: '', age: 18, gender: 'Male' };

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengerInfo, setPassengerInfo] = useState<PassengerInfo>(defaultPassenger);
  const [booking, setBooking] = useState<Booking | undefined>(undefined);

  return (
    <BookingContext.Provider
      value={{ selectedSeats, setSelectedSeats, passengerInfo, setPassengerInfo, booking, setBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingContext = (): BookingContextValue => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBookingContext must be used within BookingProvider');
  }
  return ctx;
};
