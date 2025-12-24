import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoutingTrackingController } from './routing-tracking.controller';
import { RoutingTrackingService } from './routing-tracking.service';
import { Route, RouteSchema } from './schemas/route.schema';
import { Tracking, TrackingSchema } from './schemas/tracking.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Route.name, schema: RouteSchema },
      { name: Tracking.name, schema: TrackingSchema },
    ]),
  ],
  controllers: [RoutingTrackingController],
  providers: [RoutingTrackingService],
  exports: [RoutingTrackingService],
})
export class RoutingTrackingModule {}
