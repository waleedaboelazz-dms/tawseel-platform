import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  pickupAddress: string;

  @Prop({ required: true })
  deliveryAddress: string;

  @Prop({ type: Object, required: true })
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];

  @Prop({ required: true })
  totalAmount: number;

  @Prop({ type: String, enum: ['pending', 'confirmed', 'assigned', 'picked_up', 'delivered', 'cancelled'], default: 'pending' })
  status: string;

  @Prop()
  driverId?: string;

  @Prop()
  estimatedDeliveryTime?: Date;

  @Prop()
  actualDeliveryTime?: Date;

  @Prop({ type: Object })
  specialInstructions?: {
    fragile: boolean;
    contactless: boolean;
    notes?: string;
  };
}

export const OrderSchema = SchemaFactory.createForClass(Order);
