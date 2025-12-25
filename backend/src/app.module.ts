import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from './common/logger/logger.module';
import { MetricsModule } from './common/metrics/metrics.module';
import { TracingModule } from './common/tracing/tracing.module';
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
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/delivery-platform'),
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute per IP
      },
    ]),
    LoggerModule,
    MetricsModule,
    TracingModule,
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
