import { Document } from 'mongoose';
export type BusDocument = Bus & Document & {
    createdAt: Date;
    updatedAt: Date;
};
export declare class SeatSchema {
    number: string;
    deck: 'lower' | 'upper';
    available: boolean;
    fare: number;
}
export declare class Bus {
    name: string;
    type: string;
    from: string;
    to: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    price: number;
    rating: number;
    lowerDeck: SeatSchema[];
    upperDeck: SeatSchema[];
}
export declare const BusSchema: any;
