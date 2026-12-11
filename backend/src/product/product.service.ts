import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';

import { Product } from './entities/product.entity.js';
import { User } from '../user/entities/user.entity.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { OrderItem } from '../order-item/entities/order-item.entity.js';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(UnitOfMeasure)
    private readonly unitOfMeasureRepository: Repository<UnitOfMeasure>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
  ) {}

  async create(dto: CreateProductDto, userId: number) {
    if (dto.defaultPrice === undefined) {
      throw new BadRequestException('O preço é obrigatório.');
    }

    let unitOfMeasure: UnitOfMeasure | null = null;

    if (dto.unitOfMeasureId != null) {
      unitOfMeasure = await this.findAvailableUnit(
        dto.unitOfMeasureId,
        userId,
      );
    }

    const user = await this.userRepository.findOneBy({
      id: userId,
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const product = this.productRepository.create({
      name: dto.name.trim(),
      defaultPrice: dto.defaultPrice,
      unitOfMeasure,
      user,
    });

    const saved = await this.productRepository.save(product);

    return this.findOne(saved.id, userId);
  }

  async findAll(userId: number, name?: string, defaultPrice?: string) {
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

      query.andWhere(
        'product.defaultPrice >= :min AND product.defaultPrice < :max',
        range,
      );
    }

    return query.getMany();
  }

  async findOne(id: number, userId: number): Promise<Product> {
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

  async update(id: number, dto: UpdateProductDto, userId: number) {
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
      if (dto.unitOfMeasureId === null) {
        product.unitOfMeasureId = null;
        product.unitOfMeasure = null;
      } else {
        const unitOfMeasure = await this.findAvailableUnit(
          dto.unitOfMeasureId,
          userId,
        );

        product.unitOfMeasureId = unitOfMeasure.id;
        product.unitOfMeasure = unitOfMeasure;
      }
    }

    await this.productRepository.save(product);

    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number) {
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

    const hasOrderItems = await this.orderItemRepository.exists({
      where: { productId: id },
    });

    if (hasOrderItems) {
      throw new ConflictException(
        "Não é possível excluir um produto que possui pedidos.",
      );
    }

    await this.productRepository.remove(product);

    return {
      message: 'Produto removido com sucesso.',
    };
  }

  private async findAvailableUnit(id: number, userId: number) {
    const unitOfMeasure = await this.unitOfMeasureRepository
      .createQueryBuilder('unit')
      .leftJoin('unit.user', 'owner')
      .where('unit.id = :id', { id })
      .andWhere('(owner.id = :userId OR owner.id IS NULL)', { userId })
      .getOne();

    if (!unitOfMeasure || !unitOfMeasure.isActive) {
      throw new NotFoundException(
        'Unidade de medida não encontrada ou indisponível.',
      );
    }

    return unitOfMeasure;
  }

  private getPriceRange(value: string): { min: number; max: number } {
    const normalized = value.trim().replace(',', '.');
    const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(normalized);

    if (!match) {
      throw new BadRequestException(
        'Preço inválido. Utilize até duas casas decimais.',
      );
    }

    const integerPart = match[1].replace(/^0+(?=\d)/, '');
    const fractionPart = match[2] ?? '';
    const scale = fractionPart.length;
    const multiplier = 10n ** BigInt(scale);

    const minUnits =
      BigInt(integerPart) * multiplier + BigInt(fractionPart || '0');

    let step: bigint;

    if (scale === 0) {
      step = integerPart.length === 2 ? 10n - (BigInt(integerPart) % 10n) : 1n;
    } else {
      const meaningfulFraction = fractionPart.replace(/0+$/, '');
      const decimalPlaces = Math.max(1, meaningfulFraction.length);

      step = 10n ** BigInt(scale - decimalPlaces);
    }

    const maxUnits = minUnits + step;

    const format = (units: bigint): number => {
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
}
