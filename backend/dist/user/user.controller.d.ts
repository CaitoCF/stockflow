import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    create(createUserDto: CreateUserDto): Promise<import("./entities/user.entity.js").User>;
    findAll(name?: string, email?: string, phone?: string, birthDate?: string): Promise<import("./entities/user.entity.js").User[]>;
    findOne(id: number): Promise<import("./entities/user.entity.js").User>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<import("./entities/user.entity.js").User | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
