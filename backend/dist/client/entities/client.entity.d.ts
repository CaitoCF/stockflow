import type { Relation } from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { User } from '../../user/entities/user.entity.js';
export declare class Client {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    user: Relation<User>;
    userId: number;
    orders: Relation<Order[]>;
    createdAt: Date;
    updatedAt: Date;
}
