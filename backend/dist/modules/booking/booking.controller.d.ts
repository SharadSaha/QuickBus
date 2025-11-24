import { BookingService } from './booking.service';
import { CreateBookingDto } from '../../common/dto/create-booking.dto';
import { ListBookingsDto } from '../../common/dto/list-bookings.dto';
export declare class BookingController {
    private readonly bookingService;
    constructor(bookingService: BookingService);
    create(body: CreateBookingDto): Promise<{
        data: {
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
        };
    }>;
    list(query: ListBookingsDto): Promise<{
        data: any;
    }>;
}
