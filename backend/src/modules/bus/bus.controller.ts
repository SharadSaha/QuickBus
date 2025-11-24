import { Controller, Get, Param, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { BusService } from './bus.service';
import { SearchBusDto } from '../../common/dto/search-bus.dto';
import { ParseObjectIdPipe } from '../../common/pipes/objectid.pipe';

@Controller('buses')
export class BusController {
  constructor(private readonly busService: BusService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  async list(@Query() query: SearchBusDto) {
    const data = await this.busService.findAll(query);
    return { data };
  }

  @Get(':id')
  async detail(@Param('id', ParseObjectIdPipe) id: string) {
    const data = await this.busService.findOne(id);
    return { data };
  }

  @Get(':id/seat-layout')
  async seatLayout(@Param('id', ParseObjectIdPipe) id: string) {
    const data = await this.busService.getSeatLayout(id);
    return { data };
  }
}
