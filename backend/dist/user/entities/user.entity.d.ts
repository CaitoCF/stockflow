import type { Relation } from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { Product } from '../../product/entities/product.entity.js';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    phone?: string;
    birthDate: string | null;
    orders: Relation<Order[]>;
    products: Relation<Product[]>;
    createdAt: Date;
    updatedAt: Date;
}
