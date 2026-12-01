import { OrderService } from './order.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    create(createOrderDto: CreateOrderDto): Promise<import("./entities/order.entity.js").Order>;
    findAll(note?: string, userId?: number): Promise<import("./entities/order.entity.js").Order[]>;
    findOne(id: number): Promise<import("./entities/order.entity.js").Order>;
    update(id: number, updateOrderDto: UpdateOrderDto): Promise<import("./entities/order.entity.js").Order>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
