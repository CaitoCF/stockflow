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
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity.js';
import { User } from '../user/entities/user.entity.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';
let ProductService = class ProductService {
    productRepository;
    userRepository;
    unitOfMeasureRepository;
    constructor(productRepository, userRepository, unitOfMeasureRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.unitOfMeasureRepository = unitOfMeasureRepository;
    }
    async create(dto, userId) {
        if (dto.defaultPrice === undefined) {
            throw new BadRequestException('O preço é obrigatório.');
        }
        if (dto.unitOfMeasureId === undefined) {
            throw new BadRequestException('A unidade de medida é obrigatória.');
        }
        const user = await this.userRepository.findOneBy({
            id: userId,
        });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado.');
        }
        const unitOfMeasure = await this.findAvailableUnit(dto.unitOfMeasureId, userId);
        const product = this.productRepository.create({
            name: dto.name.trim(),
            defaultPrice: dto.defaultPrice,
            unitOfMeasure,
            user,
        });
        const saved = await this.productRepository.save(product);
        return this.findOne(saved.id, userId);
    }
    async findAll(userId, name, defaultPrice) {
        const query = this.productRepository
            .createQueryBuilder('product')
            .innerJoin('product.user', 'owner')
            .leftJoinAndSelect('product.unitOfMeasure', 'unitOfMeasure')
            .where('owner.id = :userId', { userId })
            .orderBy('product.name', 'ASC');
        if (name?.trim()) {
            query.andWhere('product.name LIKE :name', {
                name: `%${name.trim()}%`,
            });
        }
        if (defaultPrice?.trim()) {
            const range = this.getPriceRange(defaultPrice);
            query.andWhere('product.defaultPrice >= :min AND product.defaultPrice < :max', range);
        }
        return query.getMany();
    }
    async findOne(id, userId) {
        const product = await this.productRepository.findOne({
            where: {
                id,
                user: {
                    id: userId,
                },
            },
            relations: {
                unitOfMeasure: true,
            },
        });
        if (!product) {
            throw new NotFoundException('Produto não encontrado.');
        }
        return product;
    }
    async update(id, dto, userId) {
        const product = await this.productRepository.findOne({
            where: {
                id,
                user: {
                    id: userId,
                },
            },
            relations: {
                unitOfMeasure: true,
            },
        });
        if (!product) {
            throw new NotFoundException('Produto não encontrado.');
        }
        if (dto.name !== undefined) {
            product.name = dto.name.trim();
        }
        if (dto.defaultPrice !== undefined) {
            product.defaultPrice = dto.defaultPrice;
        }
        if (dto.unitOfMeasureId !== undefined) {
            const unitOfMeasure = await this.findAvailableUnit(dto.unitOfMeasureId, userId);
            product.unitOfMeasure = unitOfMeasure;
        }
        await this.productRepository.save(product);
        return this.findOne(id, userId);
    }
    async remove(id, userId) {
        const product = await this.productRepository.findOne({
            where: {
                id,
                user: {
                    id: userId,
                },
            },
        });
        if (!product) {
            throw new NotFoundException('Produto não encontrado.');
        }
        await this.productRepository.remove(product);
        return {
            message: 'Produto removido com sucesso.',
        };
    }
    async findAvailableUnit(id, userId) {
        const unitOfMeasure = await this.unitOfMeasureRepository
            .createQueryBuilder('unit')
            .leftJoin('unit.user', 'owner')
            .where('unit.id = :id', { id })
            .andWhere('(owner.id = :userId OR owner.id IS NULL)', { userId })
            .getOne();
        if (!unitOfMeasure || !unitOfMeasure.isActive) {
            throw new NotFoundException('Unidade de medida não encontrada ou indisponível.');
        }
        return unitOfMeasure;
    }
    getPriceRange(value) {
        const normalized = value.trim().replace(',', '.');
        const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(normalized);
        if (!match) {
            throw new BadRequestException('Preço inválido. Utilize até duas casas decimais.');
        }
        const integerPart = match[1].replace(/^0+(?=\d)/, '');
        const fractionPart = match[2] ?? '';
        const scale = fractionPart.length;
        const multiplier = 10n ** BigInt(scale);
        const minUnits = BigInt(integerPart) * multiplier + BigInt(fractionPart || '0');
        let step;
        if (scale === 0) {
            step = integerPart.length === 2 ? 10n - (BigInt(integerPart) % 10n) : 1n;
        }
        else {
            const meaningfulFraction = fractionPart.replace(/0+$/, '');
            const decimalPlaces = Math.max(1, meaningfulFraction.length);
            step = 10n ** BigInt(scale - decimalPlaces);
        }
        const maxUnits = minUnits + step;
        const format = (units) => {
            if (scale === 0) {
                return Number(units);
            }
            const base = 10n ** BigInt(scale);
            const integer = units / base;
            const fraction = (units % base).toString().padStart(scale, '0');
            return Number(`${integer}.${fraction}`);
        };
        return {
            min: format(minUnits),
            max: format(maxUnits),
        };
    }
};
ProductService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Product)),
    __param(1, InjectRepository(User)),
    __param(2, InjectRepository(UnitOfMeasure)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository])
], ProductService);
export { ProductService };
//# sourceMappingURL=product.service.js.map