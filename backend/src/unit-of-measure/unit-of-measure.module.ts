import { Module } from '@nestjs/common';
import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { UnitOfMeasureController } from './unit-of-measure.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([UnitOfMeasure])],
  controllers: [UnitOfMeasureController],
  providers: [UnitOfMeasureService],
  exports: [TypeOrmModule],
})
export class UnitOfMeasureModule {}
