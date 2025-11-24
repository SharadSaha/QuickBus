export type BusType = 'AC' | 'Non-AC' | 'Sleeper' | 'Seater';

export interface Seat {
  number: string;
  deck: 'lower' | 'upper';
  available: boolean;
  fare: number;
}

export interface SeatLayout {
  lowerDeck: Seat[];
  upperDeck?: Seat[];
}

export interface Bus {
  _id: string;
  name: string;
  type: BusType;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  rating: number;
  seatAvailability: number;
  seatLayout?: SeatLayout;
}
