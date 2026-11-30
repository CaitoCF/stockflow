import { ProductService } from './product.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(createProductDto: CreateProductDto): Promise<import("./entities/product.entity.js").Product>;
    findAll(name?: string, defaultPrice?: number): Promise<import("./entities/product.entity.js").Product[]>;
    findOne(id: number): Promise<import("./entities/product.entity.js").Product>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<import("./entities/product.entity.js").Product | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
