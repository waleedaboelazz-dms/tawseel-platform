import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ required: true })
  orderId: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  method: string; // 'card', 'cash', 'wallet', etc.

  @Prop({ type: String, enum: ['pending', 'processing', 'completed', 'failed', 'refunded'], default: 'pending' })
  status: string;

  @Prop({ type: String, enum: ['payment', 'refund'], default: 'payment' })
  type: string;

  @Prop()
  transactionId?: string;

  @Prop()
  processedAt?: Date;

  @Prop({ type: Object })
  paymentDetails?: {
    cardLastFour?: string;
    cardBrand?: string;
    walletProvider?: string;
  };

  @Prop({ type: Object })
  refundDetails?: {
    originalTransactionId: string;
    reason: string;
  };
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
