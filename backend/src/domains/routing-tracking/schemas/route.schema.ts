import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RouteDocument = Route & Document;

@Schema({ timestamps: true })
export class Route {
  @Prop({ required: true })
  orderId: string;

  @Prop({ required: true })
  driverId: string;

  @Prop({ type: [Object], required: true })
  waypoints: {
    latitude: number;
    longitude: number;
    address: string;
    sequence: number;
  }[];

  @Prop({ required: true })
  estimatedDistance: number; // in meters

  @Prop({ required: true })
  estimatedDuration: number; // in seconds

  @Prop({ type: String, enum: ['calculated', 'active', 'completed'], default: 'calculated' })
  status: string;

  @Prop()
  actualDistance?: number;

  @Prop()
  actualDuration?: number;

  @Prop({ type: Object })
  optimization: {
    trafficAware: boolean;
    avoidTolls: boolean;
    preferHighways: boolean;
  };
}

export const RouteSchema = SchemaFactory.createForClass(Route);
