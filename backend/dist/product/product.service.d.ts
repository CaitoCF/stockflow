import { Repository } from 'typeorm';
import { Product } from './entities/product.entity.js';
import { User } from '../user/entities/user.entity.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
export declare class ProductService {
    private readonly productRepository;
    private readonly userRepository;
    private readonly unitOfMeasureRepository;
    constructor(productRepository: Repository<Product>, userRepository: Repository<User>, unitOfMeasureRepository: Repository<UnitOfMeasure>);
    create(dto: CreateProductDto, userId: number): Promise<Product>;
    findAll(userId: number, name?: string, defaultPrice?: string): Promise<Product[]>;
    findOne(id: number, userId: number): Promise<Product>;
    update(id: number, dto: UpdateProductDto, userId: number): Promise<Product>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
    private findAvailableUnit;
    private getPriceRange;
}
