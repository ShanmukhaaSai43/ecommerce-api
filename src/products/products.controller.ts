import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private service: ProductsService) {}

  @Get()
  getAllProducts() {
    return this.service.findAll();
  }

  @Get(':id')
  getProduct(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Post()
  createProduct(@Body() body) {
    return this.service.create(body);
  }
}
