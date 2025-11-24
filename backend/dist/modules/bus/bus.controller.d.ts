import { BusService } from './bus.service';
import { SearchBusDto } from '../../common/dto/search-bus.dto';
export declare class BusController {
    private readonly busService;
    constructor(busService: BusService);
    list(query: SearchBusDto): Promise<{
        data: import("./schemas/bus.schema").Bus[];
    }>;
    detail(id: string): Promise<{
        data: import("./schemas/bus.schema").Bus;
    }>;
    seatLayout(id: string): Promise<{
        data: {
            lowerDeck: import("./schemas/bus.schema").SeatSchema[];
            upperDeck: import("./schemas/bus.schema").SeatSchema[];
        };
    }>;
}
