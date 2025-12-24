import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NotificationDocument = Notification & Document;

@Schema({ timestamps: true })
export class Notification {
  @Prop({ required: true })
  userId: string;

  @Prop({ type: String, enum: ['push', 'sms', 'email'], required: true })
  type: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  message: string;

  @Prop({ type: Object })
  data?: {
    orderId?: string;
    driverId?: string;
    amount?: number;
  };

  @Prop({ type: String, enum: ['pending', 'sent', 'delivered', 'failed'], default: 'pending' })
  status: string;

  @Prop()
  sentAt?: Date;

  @Prop()
  deliveredAt?: Date;

  @Prop({ type: Object })
  metadata?: {
    priority: 'low' | 'normal' | 'high';
    template?: string;
    language?: string;
  };
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);
