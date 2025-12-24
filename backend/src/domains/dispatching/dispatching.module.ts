import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DispatchingController } from './dispatching.controller';
import { DispatchingService } from './dispatching.service';
import { Dispatch, DispatchSchema } from './schemas/dispatch.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Dispatch.name, schema: DispatchSchema }]),
  ],
  controllers: [DispatchingController],
  providers: [DispatchingService],
  exports: [DispatchingService],
})
export class DispatchingModule {}
