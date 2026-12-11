import { Module } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductController } from './product.controller.js';
import { Product } from './entities/product.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';
import { OrderItem } from '../order-item/entities/order-item.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Product, User, UnitOfMeasure, OrderItem])],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
