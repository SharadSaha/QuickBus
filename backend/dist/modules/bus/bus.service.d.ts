import { Model } from 'mongoose';
import { Bus, BusDocument } from './schemas/bus.schema';
import { SearchBusDto } from '../../common/dto/search-bus.dto';
export declare class BusService {
    private busModel;
    constructor(busModel: Model<BusDocument>);
    findAll(query: SearchBusDto): Promise<Bus[]>;
    findOne(id: string): Promise<Bus>;
    getSeatLayout(id: string): Promise<{
        lowerDeck: import("./schemas/bus.schema").SeatSchema[];
        upperDeck: import("./schemas/bus.schema").SeatSchema[];
    }>;
    reserveSeats(busId: string, seats: string[]): Promise<any>;
}
