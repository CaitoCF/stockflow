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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';
let UnitOfMeasureService = class UnitOfMeasureService {
    unitOfMeasureRepository;
    constructor(unitOfMeasureRepository) {
        this.unitOfMeasureRepository = unitOfMeasureRepository;
    }
    async create(createUnitOfMeasureDto) {
        const unit = this.unitOfMeasureRepository.create(createUnitOfMeasureDto);
        return await this.unitOfMeasureRepository.save(unit);
    }
    async findAll(name, code, symbol) {
        const filter = {};
        if (name?.trim()) {
            filter.name = ILike(`%${name.trim()}%`);
        }
        if (code?.trim()) {
            filter.code = ILike(`%${code.trim()}%`);
        }
        if (symbol?.trim()) {
            filter.symbol = ILike(`%${symbol.trim()}%`);
        }
        return await this.unitOfMeasureRepository.find({
            where: filter,
            relations: {
                user: true
            },
        });
    }
    async findOne(id) {
        const unit = await this.unitOfMeasureRepository.findOne({
            where: { id },
            relations: {
                user: true
            },
        });
        if (!unit) {
            throw new NotFoundException('Usuário não encontrado;');
        }
        return unit;
    }
    async update(id, updateUnitOfMeasureDto) {
        const result = await this.unitOfMeasureRepository.update(id, updateUnitOfMeasureDto);
        return await this.unitOfMeasureRepository.findOneBy({ id });
    }
    async remove(id) {
        const result = await this.unitOfMeasureRepository.delete(id);
        if (!result.affected) {
            throw new NotFoundException('Unidade de medida não encontrada.');
        }
        return { message: 'Unidade de medida removida com sucesso.' };
    }
};
UnitOfMeasureService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UnitOfMeasure)),
    __metadata("design:paramtypes", [Repository])
], UnitOfMeasureService);
export { UnitOfMeasureService };
//# sourceMappingURL=unit-of-measure.service.js.map