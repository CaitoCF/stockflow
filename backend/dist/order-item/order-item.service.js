var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';
let OrderItemService = class OrderItemService {
    orderItemRepository;
    orderRepository;
    productRepository;
    constructor(orderItemRepository, orderRepository, productRepository) {
        this.orderItemRepository = orderItemRepository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }
    async create(orderId, createOrderItemDto) {
        const order = await this.orderRepository.findOneBy({ id: orderId });
        if (!order) {
            throw new NotFoundException('Pedido não encontrado');
        }
        const product = await this.productRepository.findOneBy({
            id: createOrderItemDto.productId,
        });
        if (!product) {
            throw new NotFoundException('Produto não encontrado');
        }
        const subtotal = Number((createOrderItemDto.quantity * createOrderItemDto.unitPrice).toFixed(2));
        const orderItem = this.orderItemRepository.create({
            quantity: createOrderItemDto.quantity,
            unitPrice: createOrderItemDto.unitPrice,
            subtotal,
            expirationDate: createOrderItemDto.expirationDate ?? null,
            productId: product.id,
            product,
            orderId: order.id,
            order,
        });
        const saved = await this.orderItemRepository.save(orderItem);
        return this.findOne(saved.id);
    }
    async findAll(quantity, unitPrice, subtotal, productId, orderId, expirationDate) {
        const filter = {};
        if (quantity !== undefined) {
            filter.quantity = quantity;
        }
        if (unitPrice !== undefined) {
            filter.unitPrice = unitPrice;
        }
        if (subtotal !== undefined) {
            filter.subtotal = subtotal;
        }
        if (productId !== undefined) {
            filter.productId = productId;
        }
        if (orderId !== undefined) {
            filter.orderId = orderId;
        }
        if (expirationDate) {
            filter.expirationDate = expirationDate;
        }
        return this.orderItemRepository.find({
            where: filter,
            relations: {
                product: true,
                order: {
                    user: true,
                },
            },
        });
    }
    async findOne(id) {
        const orderItem = await this.orderItemRepository.findOne({
            where: { id },
            relations: {
                product: true,
                order: {
                    user: true,
                },
            },
        });
        if (!orderItem) {
            throw new NotFoundException('Item do pedido não encontrado');
        }
        return orderItem;
    }
    async update(id, UpdateOrderItemDto) {
        const orderItem = await this.orderItemRepository.findOne({
            where: { id },
            relations: {
                product: true,
                order: true,
            },
        });
        if (!orderItem) {
            throw new NotFoundException('Item do pedido não encontrado');
        }
        if (UpdateOrderItemDto.productId !== undefined) {
            const product = await this.productRepository.findOneBy({
                id: UpdateOrderItemDto.productId,
            });
            if (!product) {
                throw new NotFoundException('Produto não encontrado');
            }
            orderItem.productId = product.id;
            orderItem.product = product;
        }
        if (UpdateOrderItemDto.quantity !== undefined) {
            orderItem.quantity = UpdateOrderItemDto.quantity;
        }
        if (UpdateOrderItemDto.unitPrice !== undefined) {
            orderItem.unitPrice = UpdateOrderItemDto.unitPrice;
        }
        if (UpdateOrderItemDto.expirationDate !== undefined) {
            orderItem.expirationDate = UpdateOrderItemDto.expirationDate;
        }
        orderItem.subtotal = Number((orderItem.quantity * orderItem.unitPrice).toFixed(2));
        await this.orderItemRepository.save(orderItem);
        return this.findOne(id);
    }
    async remove(id) {
        const result = await this.orderItemRepository.delete(id);
        if (!result.affected) {
            throw new NotFoundException('Item do pedido não encontrado');
        }
        return {
            message: 'Item removido do pedido com sucesso',
        };
    }
};
OrderItemService = __decorate([
    Injectable(),
    __param(0, InjectRepository(OrderItem)),
    __param(1, InjectRepository(Order)),
    __param(2, InjectRepository(Product)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository])
], OrderItemService);
export { OrderItemService };
//# sourceMappingURL=order-item.service.js.map