import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
export declare class UserService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    create(createUserDto: CreateUserDto): Promise<{
        id: number;
        name: string;
        email: string;
        phone?: string;
        birthDate: string | null;
        orders: import("typeorm").Relation<import("../order/entities/order.entity.js").Order[]>;
        products: import("typeorm").Relation<import("../product/entities/product.entity.js").Product[]>;
        clients: import("typeorm").Relation<import("../client/entities/client.entity.js").Client[]>;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(name?: string, email?: string, phone?: string, birthDate?: string): Promise<User[]>;
    findOne(id: number): Promise<User>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<User | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
