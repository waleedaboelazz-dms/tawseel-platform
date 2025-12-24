import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument } from './schemas/notification.schema';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>,
  ) {}

  async sendNotification(
    userId: string,
    type: string,
    title: string,
    message: string,
    data?: any,
    metadata?: any
  ): Promise<Notification> {
    const notification = new this.notificationModel({
      userId,
      type,
      title,
      message,
      data,
      metadata,
    });
    const savedNotification = await notification.save();
    await this.publishNotificationSentEvent(savedNotification);
    return savedNotification;
  }

  async sendPushNotification(userId: string, title: string, message: string, data?: any): Promise<Notification> {
    return this.sendNotification(userId, 'push', title, message, data);
  }

  async sendSMS(userId: string, message: string, data?: any): Promise<Notification> {
    return this.sendNotification(userId, 'sms', 'SMS Notification', message, data);
  }

  async sendEmail(userId: string, title: string, message: string, data?: any): Promise<Notification> {
    return this.sendNotification(userId, 'email', title, message, data);
  }

  async findByUser(userId: string): Promise<Notification[]> {
    return this.notificationModel.find({ userId }).sort({ createdAt: -1 }).exec();
  }

  async markAsSent(id: string): Promise<Notification> {
    const notification = await this.notificationModel.findByIdAndUpdate(
      id,
      { status: 'sent', sentAt: new Date() },
      { new: true }
    ).exec();
    await this.publishNotificationDeliveredEvent(notification);
    return notification;
  }

  async markAsDelivered(id: string): Promise<Notification> {
    const notification = await this.notificationModel.findByIdAndUpdate(
      id,
      { status: 'delivered', deliveredAt: new Date() },
      { new: true }
    ).exec();
    await this.publishNotificationDeliveredEvent(notification);
    return notification;
  }

  // Event publisher placeholders
  async publishNotificationSentEvent(notification: Notification): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Notification sent event:', notification);
  }

  async publishNotificationDeliveredEvent(notification: Notification): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('Notification delivered event:', notification);
  }
}
