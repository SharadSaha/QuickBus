export declare class CreateBookingDto {
    busId: string;
    seats: string[];
    userInfo: {
        name: string;
        age: number;
        gender: string;
    };
    amount: number;
    userEmail: string;
    couponCode?: string;
    travelDate?: string;
}
