import { type Relation } from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { Product } from '../../product/entities/product.entity.js';
export declare class OrderItem {
    id: number;
    quantity: number;
    unitPrice: number;
    subtotal: number;
    productId: number;
    product: Relation<Product>;
    orderId: number;
    order: Relation<Order>;
    expirationDate: string | null;
    createdAt: Date;
    updatedAt: Date;
}
