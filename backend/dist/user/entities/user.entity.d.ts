import type { Relation } from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { Product } from '../../product/entities/product.entity.js';
import type { Client } from '../../client/entities/client.entity.js';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    phone?: string;
    birthDate: string | null;
    orders: Relation<Order[]>;
    products: Relation<Product[]>;
    clients: Relation<Client[]>;
    createdAt: Date;
    updatedAt: Date;
}
