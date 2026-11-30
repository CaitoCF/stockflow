import type { Relation } from 'typeorm';
import type { UnitOfMeasure } from '../../unit-of-measure/entities/unit-of-measure.entity.js';
import type { User } from '../../user/entities/user.entity.js';
export declare class Product {
    id: number;
    name: string;
    defaultPrice: number;
    unitOfMeasureId: number | null;
    unitOfMeasure: Relation<UnitOfMeasure>;
    userId: number;
    user: Relation<User> | null;
    createdAt: Date;
    updatedAt: Date;
}
