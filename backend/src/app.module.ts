import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IdentityAccessModule } from './domains/identity-access/identity-access.module';
import { OrdersModule } from './domains/orders/orders.module';
import { DispatchingModule } from './domains/dispatching/dispatching.module';
import { RoutingTrackingModule } from './domains/routing-tracking/routing-tracking.module';
import { NotificationsModule } from './domains/notifications/notifications.module';
import { PaymentsModule } from './domains/payments/payments.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/delivery-platform'),
    IdentityAccessModule,
    OrdersModule,
    DispatchingModule,
    RoutingTrackingModule,
    NotificationsModule,
    PaymentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
