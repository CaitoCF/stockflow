import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';
import { OrderItemController } from './order-item.controller.js';
import { OrderItemService } from './order-item.service.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([OrderItem, Order, Product, UnitOfMeasure])],
  controllers: [OrderItemController],
  providers: [OrderItemService],
  exports: [OrderItemService],
})
export class OrderItemModule {}
