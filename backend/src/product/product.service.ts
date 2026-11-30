import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity.js';
import { FindOptionsWhere, ILike, Raw, Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.productRepository.create(createProductDto);

    return await this.productRepository.save(product);
  }

  async findAll(name?: string, defaultPrice?: number) {
    const filter: FindOptionsWhere<Product> = {};

    if (name?.trim()) {
      filter.name = ILike(`%${name.trim()}%`);
    }

    if (defaultPrice !== undefined) {
      filter.defaultPrice = defaultPrice;
    }

    return await this.productRepository.find({
      where: filter,
      relations: {
        unitOfMeasure: true,
        user: true,
      },
    });
  }

  async findOne(id: number) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: {
        unitOfMeasure: true,
        user: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado;');
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const result = await this.productRepository.update(id, updateProductDto);

    return await this.productRepository.findOneBy({ id });
  }

  async remove(id: number) {
    const result = await this.productRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Produto não encontrado.');
    }

    return { message: 'Produto removido com sucesso.' };
  }
}
