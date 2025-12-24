import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('push')
  sendPushNotification(
    @Body('userId') userId: string,
    @Body('title') title: string,
    @Body('message') message: string,
    @Body('data') data?: any
  ) {
    return this.notificationsService.sendPushNotification(userId, title, message, data);
  }

  @Post('sms')
  sendSMS(
    @Body('userId') userId: string,
    @Body('message') message: string,
    @Body('data') data?: any
  ) {
    return this.notificationsService.sendSMS(userId, message, data);
  }

  @Post('email')
  sendEmail(
    @Body('userId') userId: string,
    @Body('title') title: string,
    @Body('message') message: string,
    @Body('data') data?: any
  ) {
    return this.notificationsService.sendEmail(userId, title, message, data);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.notificationsService.findByUser(userId);
  }

  @Patch(':id/sent')
  markAsSent(@Param('id') id: string) {
    return this.notificationsService.markAsSent(id);
  }

  @Patch(':id/delivered')
  markAsDelivered(@Param('id') id: string) {
    return this.notificationsService.markAsDelivered(id);
  }
}
