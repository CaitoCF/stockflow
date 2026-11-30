var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { UnitOfMeasureController } from './unit-of-measure.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';
let UnitOfMeasureModule = class UnitOfMeasureModule {
};
UnitOfMeasureModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([UnitOfMeasure])],
        controllers: [UnitOfMeasureController],
        providers: [UnitOfMeasureService],
        exports: [TypeOrmModule],
    })
], UnitOfMeasureModule);
export { UnitOfMeasureModule };
//# sourceMappingURL=unit-of-measure.module.js.map