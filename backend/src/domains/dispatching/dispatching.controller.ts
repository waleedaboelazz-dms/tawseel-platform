import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { DispatchingService } from './dispatching.service';

@Controller('dispatching')
export class DispatchingController {
  constructor(private readonly dispatchingService: DispatchingService) {}

  @Post()
  create(@Body('orderId') orderId: string, @Body('driverId') driverId: string) {
    return this.dispatchingService.create(orderId, driverId);
  }

  @Get()
  findAll() {
    return this.dispatchingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dispatchingService.findOne(id);
  }

  @Patch(':id/location')
  updateLocation(
    @Param('id') id: string,
    @Body('latitude') latitude: number,
    @Body('longitude') longitude: number
  ) {
    return this.dispatchingService.updateLocation(id, latitude, longitude);
  }

  @Patch(':id/complete')
  completeDispatch(@Param('id') id: string) {
    return this.dispatchingService.completeDispatch(id);
  }
}
