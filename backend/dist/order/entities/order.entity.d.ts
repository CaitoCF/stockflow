import type { Relation } from 'typeorm';
import type { User } from '../../user/entities/user.entity.js';
import type { OrderItem } from '../../order-item/entities/order-item.entity.js';
export declare class Order {
    id: number;
    note: string | null;
    userId: number;
    user: Relation<User>;
    items: Relation<OrderItem[]>;
    expirationDate: string;
    createdAt: Date;
    updatedAt: Date;
}
