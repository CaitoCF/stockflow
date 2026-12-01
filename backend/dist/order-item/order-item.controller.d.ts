import { OrderItemService } from './order-item.service.js';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
export declare class OrderItemController {
    private readonly orderItemService;
    constructor(orderItemService: OrderItemService);
    create(orderId: number, createOrderItemDto: CreateOrderItemDto): Promise<import("./entities/order-item.entity.js").OrderItem>;
    findAll(quantity?: number, unitPrice?: number, subtotal?: number, productId?: number, orderId?: number, expirationDate?: string): Promise<import("./entities/order-item.entity.js").OrderItem[]>;
    findOne(id: number): Promise<import("./entities/order-item.entity.js").OrderItem>;
    update(id: number, updateOrderItemDto: UpdateOrderItemDto): Promise<import("./entities/order-item.entity.js").OrderItem>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
