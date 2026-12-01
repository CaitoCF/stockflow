import type { Relation } from 'typeorm';
import type { User } from '../../user/entities/user.entity.js';
import type { OrderItem } from '../../order-item/entities/order-item.entity.js';
import { Client } from '../../client/entities/client.entity.js';
export declare class Order {
    id: number;
    note: string | null;
    userId: number;
    user: Relation<User>;
    items: Relation<OrderItem[]>;
    clientId: number;
    client: Relation<Client>;
    createdAt: Date;
    updatedAt: Date;
}
