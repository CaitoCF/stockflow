import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
import { Repository } from 'typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';
export declare class OrderItemService {
    private readonly orderItemRepository;
    private readonly orderRepository;
    private readonly productRepository;
    constructor(orderItemRepository: Repository<OrderItem>, orderRepository: Repository<Order>, productRepository: Repository<Product>);
    create(orderId: number, createOrderItemDto: CreateOrderItemDto): Promise<OrderItem>;
    findAll(quantity?: number, unitPrice?: number, subtotal?: number, productId?: number, orderId?: number, expirationDate?: string): Promise<OrderItem[]>;
    findOne(id: number): Promise<OrderItem>;
    update(id: number, UpdateOrderItemDto: UpdateOrderItemDto): Promise<OrderItem>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
