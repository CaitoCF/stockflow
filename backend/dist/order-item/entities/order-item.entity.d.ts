import { type Relation } from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { Product } from '../../product/entities/product.entity.js';
export declare class OrderItem {
    id: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
    productId: string;
    product: Relation<Product>;
    orderId: number;
    order: Relation<Order>;
    createdAt: Date;
    updatedAt: Date;
}
