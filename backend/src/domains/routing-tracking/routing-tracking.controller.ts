import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { RoutingTrackingService } from './routing-tracking.service';

@Controller('routing-tracking')
export class RoutingTrackingController {
  constructor(private readonly routingTrackingService: RoutingTrackingService) {}

  @Post('routes')
  createRoute(
    @Body('orderId') orderId: string,
    @Body('driverId') driverId: string,
    @Body('waypoints') waypoints: any[]
  ) {
    return this.routingTrackingService.createRoute(orderId, driverId, waypoints);
  }

  @Post('tracking')
  updateTracking(
    @Body('orderId') orderId: string,
    @Body('driverId') driverId: string,
    @Body('location') location: any
  ) {
    return this.routingTrackingService.updateTracking(orderId, driverId, location);
  }

  @Get('routes/:orderId')
  findRoute(@Param('orderId') orderId: string) {
    return this.routingTrackingService.findRoute(orderId);
  }

  @Get('tracking/:orderId')
  findTracking(@Param('orderId') orderId: string) {
    return this.routingTrackingService.findTracking(orderId);
  }

  @Patch('routes/:orderId/optimize')
  optimizeRoute(@Param('orderId') orderId: string, @Body('preferences') preferences: any) {
    return this.routingTrackingService.optimizeRoute(orderId, preferences);
  }
}
