import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DispatchDocument = Dispatch & Document;

@Schema({ timestamps: true })
export class Dispatch {
  @Prop({ required: true })
  orderId: string;

  @Prop({ required: true })
  driverId: string;

  @Prop({ type: String, enum: ['assigned', 'in_progress', 'completed', 'failed'], default: 'assigned' })
  status: string;

  @Prop()
  assignedAt: Date;

  @Prop()
  completedAt?: Date;

  @Prop({ type: Object })
  location?: {
    latitude: number;
    longitude: number;
  };

  @Prop({ type: [Object] })
  route: {
    latitude: number;
    longitude: number;
    timestamp: Date;
  }[];
}

export const DispatchSchema = SchemaFactory.createForClass(Dispatch);
