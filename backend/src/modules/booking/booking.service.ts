import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { BusService } from '../bus/bus.service';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from '../../common/dto/create-booking.dto';

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    private readonly busService: BusService
  ) {}

  async create(payload: CreateBookingDto) {
    const busDoc = await this.busService.reserveSeats(payload.busId, payload.seats);
    const allSeats = [...(busDoc.lowerDeck || []), ...(busDoc.upperDeck || [])];
    const baseAmount = payload.seats.reduce((sum, seatNo) => {
      const seat = allSeats.find((s) => s.number === seatNo);
      return sum + (seat?.fare || busDoc.price);
    }, 0);

    const discount = await this.calculateDiscount(
      payload.couponCode,
      payload.userEmail,
      baseAmount,
      busDoc.type,
      payload.travelDate
    );
    const finalAmount = Math.max(baseAmount - discount, 0);

    const booking = await this.bookingModel.create({
      ...payload,
      couponCode: payload.couponCode,
      discount,
      amount: finalAmount,
      busId: new Types.ObjectId(payload.busId)
    });

    const bus = await this.busService.findOne(payload.busId);

    return {
      bookingId: booking.id,
      status: booking.status,
      seats: booking.seats,
      amount: booking.amount,
      userInfo: booking.userInfo,
      createdAt: booking.createdAt,
      userEmail: booking.userEmail,
      couponCode: booking.couponCode,
      discount: booking.discount,
      travelDate: booking.travelDate,
      bus
    };
  }

  async listByUserEmail(userEmail?: string) {
    const filter = userEmail ? { userEmail } : {};
    const bookings = await this.bookingModel
      .find(filter)
      .populate('busId')
      .sort({ createdAt: -1 })
      .lean();
    return bookings.map((b: any) => ({
      ...b,
      bookingId: b._id?.toString(),
      bus: b.busId
    }));
  }

  private async calculateDiscount(
    couponCode: string | undefined,
    userEmail: string,
    baseAmount: number,
    busType: string,
    travelDate?: string
  ) {
    if (!couponCode) return 0;
    const code = couponCode.toUpperCase();
    const travel = travelDate ? new Date(travelDate) : null;
    const isWeekend = travel ? [0, 6].includes(travel.getDay()) : false;
    const daysAway =
      travel && !Number.isNaN(travel.getTime())
        ? Math.ceil((travel.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        : 0;

    if (code === 'WELCOME50') {
      const used = await this.bookingModel.exists({ userEmail, couponCode: 'WELCOME50' });
      if (used) {
        throw new BadRequestException('WELCOME50 already used');
      }
      return Math.min(50, baseAmount);
    }
    if (code === 'SAVER10') {
      if (['AC', 'Sleeper'].includes(busType)) {
        return Math.min(baseAmount * 0.1, 150);
      }
      throw new BadRequestException('SAVER10 valid only on AC/Sleeper buses');
    }
    if (code === 'WEEKEND15') {
      if (!isWeekend) throw new BadRequestException('WEEKEND15 valid for weekend travel only');
      return Math.min(baseAmount * 0.15, 200);
    }
    if (code === 'EARLYBIRD') {
      if (daysAway < 7) throw new BadRequestException('EARLYBIRD requires 7+ days advance booking');
      return Math.min(100, baseAmount);
    }
    throw new BadRequestException('Invalid coupon code');
  }
}
