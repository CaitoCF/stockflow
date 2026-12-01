import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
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
    findAll(name?: string, email?: string, phone?: string, birthDate?: string): Promise<import("./entities/user.entity.js").User[]>;
    findOne(id: number): Promise<import("./entities/user.entity.js").User>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<import("./entities/user.entity.js").User | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
