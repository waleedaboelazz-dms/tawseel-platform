import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  createPayment(
    @Body('orderId') orderId: string,
    @Body('amount') amount: number,
    @Body('method') method: string
  ) {
    return this.paymentsService.createPayment(orderId, amount, method);
  }

  @Patch(':id/process')
  processPayment(@Param('id') id: string) {
    return this.paymentsService.processPayment(id);
  }

  @Patch(':id/refund')
  refundPayment(@Param('id') id: string, @Body('amount') amount?: number) {
    return this.paymentsService.refundPayment(id, amount);
  }

  @Get('order/:orderId')
  findByOrder(@Param('orderId') orderId: string) {
    return this.paymentsService.findByOrder(orderId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }
}
