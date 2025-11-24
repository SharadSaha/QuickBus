import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BusDocument = Bus & Document & { createdAt: Date; updatedAt: Date };

@Schema({ _id: false })
export class SeatSchema {
  @Prop({ required: true })
  number!: string;

  @Prop({ required: true, enum: ['lower', 'upper'], default: 'lower' })
  deck!: 'lower' | 'upper';

  @Prop({ required: true, default: true })
  available!: boolean;

  @Prop({ required: true, default: 0 })
  fare!: number;
}

const SeatSchemaFactory = SchemaFactory.createForClass(SeatSchema);

@Schema({ timestamps: true })
export class Bus {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, enum: ['AC', 'Non-AC', 'Sleeper', 'Seater'] })
  type!: string;

  @Prop({ required: true, index: true })
  from!: string;

  @Prop({ required: true, index: true })
  to!: string;

  @Prop({ required: true })
  departureTime!: string;

  @Prop({ required: true })
  arrivalTime!: string;

  @Prop({ required: true })
  duration!: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ required: true, default: 4.2 })
  rating!: number;

  @Prop({ type: [SeatSchemaFactory], default: [] })
  lowerDeck!: SeatSchema[];

  @Prop({ type: [SeatSchemaFactory], default: [] })
  upperDeck!: SeatSchema[];
}

export const BusSchema = SchemaFactory.createForClass(Bus);
