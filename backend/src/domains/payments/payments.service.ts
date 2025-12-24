import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment, PaymentDocument } from './schemas/payment.schema';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
  ) {}

  async createPayment(orderId: string, amount: number, method: string): Promise<Payment> {
    const payment = new this.paymentModel({
      orderId,
      amount,
      method,
      status: 'pending',
    });
    const savedPayment = await payment.save();
    await this.publishPaymentCreatedEvent(savedPayment);
    return savedPayment;
  }

  async processPayment(id: string): Promise<Payment> {
    const payment = await this.paymentModel.findByIdAndUpdate(
      id,
      { status: 'processing' },
      { new: true }
    ).exec();
    // Simulate payment processing
    const success = Math.random() > 0.1; // 90% success rate
    const finalStatus = success ? 'completed' : 'failed';
    const updatedPayment = await this.paymentModel.findByIdAndUpdate(
      id,
      {
        status: finalStatus,
        processedAt: new Date(),
        transactionId: success ? `txn_${Date.now()}` : undefined
      },
      { new: true }
    ).exec();
    await this.publishPaymentProcessedEvent(updatedPayment);
    return updatedPayment;
  }

  async refundPayment(id: string, amount?: number): Promise<Payment> {
    const payment = await this.paymentModel.findById(id).exec();
    const refundAmount = amount || payment.amount;
    const refund = new this.paymentModel({
      orderId: payment.orderId,
      amount: -refundAmount,
      method: payment.method,
      status: 'completed',
      type: 'refund',
      transactionId: `refund_${Date.now()}`,
      processedAt: new Date(),
    });
    const savedRefund = await refund.save();
    await this.publishPaymentRefundedEvent(savedRefund);
    return savedRefund;
  }

  async findByOrder(orderId: string): Promise<Payment[]> {
    return this.paymentModel.find({ orderId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Payment> {
    return this.paymentModel.findById(id).exec();
  }

  // Event publisher placeholders
  async publishPaymentCreatedEvent(payment: Payment): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Payment created event:', payment);
  }

  async publishPaymentProcessedEvent(payment: Payment): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Payment processed event:', payment);
  }

  async publishPaymentRefundedEvent(payment: Payment): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Payment refunded event:', payment);
  }
}
