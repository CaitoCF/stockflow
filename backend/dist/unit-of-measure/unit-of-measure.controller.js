var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';
let UnitOfMeasureController = class UnitOfMeasureController {
    unitOfMeasureService;
    constructor(unitOfMeasureService) {
        this.unitOfMeasureService = unitOfMeasureService;
    }
    create(createUnitOfMeasureDto) {
        return this.unitOfMeasureService.create(createUnitOfMeasureDto);
    }
    findAll(name, code, symbol) {
        return this.unitOfMeasureService.findAll(name, code, symbol);
    }
    findOne(id) {
        return this.unitOfMeasureService.findOne(id);
    }
    update(id, updateUnitOfMeasureDto) {
        return this.unitOfMeasureService.update(id, updateUnitOfMeasureDto);
    }
    remove(id) {
        return this.unitOfMeasureService.remove(id);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUnitOfMeasureDto]),
    __metadata("design:returntype", void 0)
], UnitOfMeasureController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query('name')),
    __param(1, Query('code')),
    __param(2, Query('symbol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], UnitOfMeasureController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UnitOfMeasureController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateUnitOfMeasureDto]),
    __metadata("design:returntype", void 0)
], UnitOfMeasureController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UnitOfMeasureController.prototype, "remove", null);
UnitOfMeasureController = __decorate([
    Controller('unit-of-measure'),
    __metadata("design:paramtypes", [UnitOfMeasureService])
], UnitOfMeasureController);
export { UnitOfMeasureController };
//# sourceMappingURL=unit-of-measure.controller.js.map