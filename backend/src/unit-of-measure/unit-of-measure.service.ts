import {
    Injectable,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Product } from '../product/entities/product.entity.js';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';

@Injectable()
export class UnitOfMeasureService {
  constructor(
    @InjectRepository(UnitOfMeasure)
    private readonly unitOfMeasureRepository: Repository<UnitOfMeasure>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(dto: CreateUnitOfMeasureDto, userId: number) {
    const user = await this.userRepository.findOneBy({
      id: userId,
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const unit = this.unitOfMeasureRepository.create({
      name: dto.name.trim(),
      code: dto.code?.trim().toUpperCase() || null,
      symbol: dto.symbol?.trim() || null,
      isActive: dto.isActive ?? true,
      user,
    });

    const saved = await this.unitOfMeasureRepository.save(unit);

    return this.findOne(saved.id, userId);
  }

  async findAll(userId: number, name?: string, code?: string, symbol?: string) {
    const query = this.unitOfMeasureRepository
      .createQueryBuilder('unit')
      .leftJoinAndSelect('unit.user', 'user')
      .where('(user.id = :userId OR user.id IS NULL)', { userId });

    if (name?.trim()) {
      query.andWhere('LOWER(unit.name) LIKE LOWER(:name)', {
        name: `%${name.trim()}%`,
      });
    }

    if (code?.trim()) {
      query.andWhere('LOWER(unit.code) LIKE LOWER(:code)', {
        code: `%${code.trim()}%`,
      });
    }

    if (symbol?.trim()) {
      query.andWhere('LOWER(unit.symbol) LIKE LOWER(:symbol)', {
        symbol: `%${symbol.trim()}%`,
      });
    }

    return query.orderBy('unit.name', 'ASC').getMany();
  }

  async findOne(id: number, userId: number): Promise<UnitOfMeasure> {
    const unit = await this.unitOfMeasureRepository
      .createQueryBuilder('unit')
      .leftJoinAndSelect('unit.user', 'user')
      .where('unit.id = :id', { id })
      .andWhere('(user.id = :userId OR user.id IS NULL)', { userId })
      .getOne();

    if (!unit) {
      throw new NotFoundException('Unidade de medida não encontrada.');
    }

    return unit;
  }

  async update(id: number, dto: UpdateUnitOfMeasureDto, userId: number) {
    const unit = await this.unitOfMeasureRepository
      .createQueryBuilder('unit')
      .innerJoin('unit.user', 'user')
      .where('unit.id = :id', { id })
      .andWhere('user.id = :userId', { userId })
      .getOne();

    if (!unit) {
      throw new NotFoundException('Unidade de medida não encontrada.');
    }

    if (dto.name !== undefined) {
      unit.name = dto.name.trim();
    }

    if (dto.code !== undefined) {
      unit.code = dto.code.trim().toUpperCase() || null;
    }

    if (dto.symbol !== undefined) {
      unit.symbol = dto.symbol.trim() || null;
    }

    if (dto.isActive !== undefined) {
      unit.isActive = dto.isActive;
    }

    await this.unitOfMeasureRepository.save(unit);

    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number) {
    const unit = await this.unitOfMeasureRepository
      .createQueryBuilder('unit')
      .innerJoin('unit.user', 'user')
      .where('unit.id = :id', { id })
      .andWhere('user.id = :userId', { userId })
      .getOne();

    if (!unit) {
      throw new NotFoundException('Unidade de medida não encontrada.');
    }

    const productsUsingUnit = await this.productRepository.count({
      where: {
        unitOfMeasure: {
          id,
        },
      },
    });

    if (productsUsingUnit > 0) {
      throw new ConflictException(
        'Não é possível excluir uma unidade de medida vinculada a produtos.',
      );
    }

    await this.unitOfMeasureRepository.remove(unit);

    return {
      message: 'Unidade de medida removida com sucesso.',
    };
  }
}