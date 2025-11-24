import { Model } from 'mongoose';
import { BusService } from '../bus/bus.service';
import { BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from '../../common/dto/create-booking.dto';
export declare class BookingService {
    private bookingModel;
    private readonly busService;
    constructor(bookingModel: Model<BookingDocument>, busService: BusService);
    create(payload: CreateBookingDto): Promise<{
        bookingId: any;
        status: any;
        seats: any;
        amount: any;
        userInfo: any;
        createdAt: any;
        userEmail: any;
        couponCode: any;
        discount: any;
        travelDate: any;
        bus: import("../bus/schemas/bus.schema").Bus;
    }>;
    listByUserEmail(userEmail?: string): Promise<any>;
    private calculateDiscount;
}
