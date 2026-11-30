import { Module } from '@nestjs/common';
import { OrderItemService } from './order-item.service.js';
import { OrderItemController } from './order-item.controller.js';
import { OrderItem } from './entities/order-item.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([OrderItem])],
  controllers: [OrderItemController],
  providers: [OrderItemService],
})
export class OrderItemModule {}
