import { Body, Controller, Get, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from '../../common/dto/create-booking.dto';
import { ListBookingsDto } from '../../common/dto/list-bookings.dto';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  async create(@Body() body: CreateBookingDto) {
    const data = await this.bookingService.create(body);
    return { data };
  }

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  async list(@Query() query: ListBookingsDto) {
    const data = await this.bookingService.listByUserEmail(query.userEmail);
    return { data };
  }
}
