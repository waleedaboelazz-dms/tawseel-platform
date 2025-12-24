import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TrackingDocument = Tracking & Document;

@Schema({ timestamps: true })
export class Tracking {
  @Prop({ required: true })
  orderId: string;

  @Prop({ required: true })
  driverId: string;

  @Prop({ required: true })
  latitude: number;

  @Prop({ required: true })
  longitude: number;

  @Prop()
  accuracy?: number;

  @Prop()
  speed?: number;

  @Prop()
  heading?: number;

  @Prop({ type: String, enum: ['moving', 'stopped', 'idle'], default: 'moving' })
  status: string;

  @Prop()
  batteryLevel?: number;

  @Prop({ type: Object })
  metadata?: {
    deviceId: string;
    appVersion: string;
    osVersion: string;
  };
}

export const TrackingSchema = SchemaFactory.createForClass(Tracking);
