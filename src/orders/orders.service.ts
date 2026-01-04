import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private orderRepo: Repository<Order>,
    ) { }

    findAll() {
        return this.orderRepo.find({
            relations: ['items'],
        });
    }

    createOrder(orderData: Partial<Order>) {
        return this.orderRepo.save(orderData);
    }

}
