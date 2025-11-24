import { Document, Types } from 'mongoose';
export type BookingDocument = Booking & Document & {
    createdAt: Date;
    updatedAt: Date;
};
declare class UserInfo {
    name: string;
    age: number;
    gender: string;
}
export declare class Booking {
    busId: Types.ObjectId;
    userInfo: UserInfo;
    userEmail: string;
    seats: string[];
    amount: number;
    status: string;
    couponCode?: string;
    discount?: number;
    travelDate?: string;
}
export declare const BookingSchema: any;
export {};
