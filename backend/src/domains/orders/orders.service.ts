import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = new this.orderModel(createOrderDto);
    const savedOrder = await order.save();
    await this.publishOrderCreatedEvent(savedOrder);
    return savedOrder;
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().exec();
  }

  async findOne(id: string): Promise<Order> {
    return this.orderModel.findById(id).exec();
  }

  async updateStatus(id: string, status: string): Promise<Order> {
    const order = await this.orderModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
    await this.publishOrderStatusUpdatedEvent(order);
    return order;
  }

  async assignDriver(id: string, driverId: string): Promise<Order> {
    const order = await this.orderModel.findByIdAndUpdate(id, { driverId, status: 'assigned' }, { new: true }).exec();
    await this.publishOrderAssignedEvent(order);
    return order;
  }

  // Event publisher placeholders
  async publishOrderCreatedEvent(order: Order): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Order created event:', order);
  }

  async publishOrderStatusUpdatedEvent(order: Order): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Order status updated event:', order);
  }

  async publishOrderAssignedEvent(order: Order): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Order assigned event:', order);
  }
}
