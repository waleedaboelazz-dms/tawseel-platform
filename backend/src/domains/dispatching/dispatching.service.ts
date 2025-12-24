import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dispatch, DispatchDocument } from './schemas/dispatch.schema';

@Injectable()
export class DispatchingService {
  constructor(
    @InjectModel(Dispatch.name) private dispatchModel: Model<DispatchDocument>,
  ) {}

  async create(orderId: string, driverId: string): Promise<Dispatch> {
    const dispatch = new this.dispatchModel({ orderId, driverId, assignedAt: new Date() });
    const savedDispatch = await dispatch.save();
    await this.publishDispatchCreatedEvent(savedDispatch);
    return savedDispatch;
  }

  async findAll(): Promise<Dispatch[]> {
    return this.dispatchModel.find().exec();
  }

  async findOne(id: string): Promise<Dispatch> {
    return this.dispatchModel.findById(id).exec();
  }

  async updateLocation(id: string, latitude: number, longitude: number): Promise<Dispatch> {
    const dispatch = await this.dispatchModel.findByIdAndUpdate(
      id,
      {
        location: { latitude, longitude },
        $push: { route: { latitude, longitude, timestamp: new Date() } }
      },
      { new: true }
    ).exec();
    await this.publishLocationUpdatedEvent(dispatch);
    return dispatch;
  }

  async completeDispatch(id: string): Promise<Dispatch> {
    const dispatch = await this.dispatchModel.findByIdAndUpdate(
      id,
      { status: 'completed', completedAt: new Date() },
      { new: true }
    ).exec();
    await this.publishDispatchCompletedEvent(dispatch);
    return dispatch;
  }

  // Event publisher placeholders
  async publishDispatchCreatedEvent(dispatch: Dispatch): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Dispatch created event:', dispatch);
  }

  async publishLocationUpdatedEvent(dispatch: Dispatch): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Location updated event:', dispatch);
  }

  async publishDispatchCompletedEvent(dispatch: Dispatch): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Dispatch completed event:', dispatch);
  }
}
