import { ProductService } from './product.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(dto: CreateProductDto, userId: number): Promise<import("./entities/product.entity.js").Product>;
    findAll(userId: number, name?: string, defaultPrice?: string): Promise<import("./entities/product.entity.js").Product[]>;
    findOne(id: number, userId: number): Promise<import("./entities/product.entity.js").Product>;
    update(id: number, dto: UpdateProductDto, userId: number): Promise<import("./entities/product.entity.js").Product>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
}
