import { Module } from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderController } from './order.controller.js';
import { Order } from './entities/order.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from '../client/entities/client.entity.js';
import { User } from '../user/entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Client, User])],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
