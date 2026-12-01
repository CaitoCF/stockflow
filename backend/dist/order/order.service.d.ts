import { Repository } from 'typeorm';
import { Order } from './entities/order.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Client } from '../client/entities/client.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
export declare class OrderService {
    private readonly orderRepository;
    private readonly userRepository;
    private readonly clientRepository;
    constructor(orderRepository: Repository<Order>, userRepository: Repository<User>, clientRepository: Repository<Client>);
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(note?: string, userId?: number): Promise<Order[]>;
    findOne(id: number): Promise<Order>;
    update(id: number, dto: UpdateOrderDto): Promise<Order>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
