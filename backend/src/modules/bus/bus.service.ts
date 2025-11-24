import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Bus, BusDocument } from './schemas/bus.schema';
import { SearchBusDto } from '../../common/dto/search-bus.dto';

@Injectable()
export class BusService {
  constructor(@InjectModel(Bus.name) private busModel: Model<BusDocument>) {}

  async findAll(query: SearchBusDto): Promise<Bus[]> {
    const buses = await this.busModel
      .find({ from: query.from, to: query.to })
      .sort({ departureTime: 1 })
      .lean();
    return buses.map((bus) => ({
      ...bus,
      seatAvailability: (bus.lowerDeck?.filter((s) => s.available).length || 0) + (bus.upperDeck?.filter((s) => s.available).length || 0)
    })) as Bus[];
  }

  async findOne(id: string): Promise<Bus> {
    const bus = await this.busModel.findById(id).lean();
    if (!bus) {
      throw new NotFoundException('Bus not found');
    }
    return bus as unknown as Bus;
  }

  async getSeatLayout(id: string) {
    const bus = await this.findOne(id);
    return { lowerDeck: bus.lowerDeck, upperDeck: bus.upperDeck };
  }

  async reserveSeats(busId: string, seats: string[]) {
    const bus = await this.busModel.findById(busId);
    if (!bus) throw new NotFoundException('Bus not found');

    const allSeats = [...bus.lowerDeck, ...bus.upperDeck];
    const invalid = seats.filter((seat) => !allSeats.find((s) => s.number === seat));
    if (invalid.length) {
      throw new BadRequestException(`Invalid seats: ${invalid.join(',')}`);
    }
    const unavailable = seats.filter((seat) => {
      const seatDoc = allSeats.find((s) => s.number === seat);
      return seatDoc && !seatDoc.available;
    });
    if (unavailable.length) {
      throw new BadRequestException(`Seats already booked: ${unavailable.join(',')}`);
    }

    bus.lowerDeck = bus.lowerDeck.map((s) =>
      seats.includes(s.number) ? { ...s, available: false } : s
    );
    bus.upperDeck = bus.upperDeck.map((s) =>
      seats.includes(s.number) ? { ...s, available: false } : s
    );

    await bus.save();
    return bus;
  }
}
