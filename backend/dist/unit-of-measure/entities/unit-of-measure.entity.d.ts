import { Relation } from 'typeorm';
import { User } from '../../user/entities/user.entity.js';
export declare class UnitOfMeasure {
    id: number;
    code: string;
    name: string;
    symbol: string;
    userId: number | null;
    user: Relation<User> | null;
    isActive: boolean;
}
