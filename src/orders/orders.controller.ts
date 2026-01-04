import { Controller, Post, Body, Get } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private service: OrdersService) {}

  @Post()
  createOrder(@Body() body) {
    return this.service.createOrder({
      totalAmount: body.totalAmount,
      status: 'CREATED',
      items: body.items,
    });
  }

  @Get()
  getAllOrders() {
    return this.service.findAll();
  }
}
