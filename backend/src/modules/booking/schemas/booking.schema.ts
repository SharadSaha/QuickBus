import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BookingDocument = Booking & Document & { createdAt: Date; updatedAt: Date };

@Schema({ _id: false })
class UserInfo {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  age!: number;

  @Prop({ required: true })
  gender!: string;
}

@Schema({ timestamps: true })
export class Booking {
  @Prop({ type: Types.ObjectId, ref: 'Bus', required: true })
  busId!: Types.ObjectId;

  @Prop({ type: UserInfo, required: true })
  userInfo!: UserInfo;

  @Prop({ required: true })
  userEmail!: string;

  @Prop({ type: [String], required: true })
  seats!: string[];

  @Prop({ required: true })
  amount!: number;

  @Prop({ default: 'confirmed' })
  status!: string;

  @Prop()
  couponCode?: string;

  @Prop({ default: 0 })
  discount?: number;

  @Prop()
  travelDate?: string;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);
