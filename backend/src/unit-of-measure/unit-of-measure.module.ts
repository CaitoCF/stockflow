import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Product } from '../product/entities/product.entity.js';
import { UnitOfMeasureController } from './unit-of-measure.controller.js';
import { UnitOfMeasureService } from './unit-of-measure.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([UnitOfMeasure, User, Product])],
  controllers: [UnitOfMeasureController],
  providers: [UnitOfMeasureService],
  exports: [UnitOfMeasureService],
})
export class UnitOfMeasureModule {}
