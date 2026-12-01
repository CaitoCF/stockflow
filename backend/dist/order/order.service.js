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
import { ILike, Repository } from 'typeorm';
import { Order } from './entities/order.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Client } from '../client/entities/client.entity.js';
let OrderService = class OrderService {
    orderRepository;
    userRepository;
    clientRepository;
    constructor(orderRepository, userRepository, clientRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.clientRepository = clientRepository;
    }
    async create(createOrderDto) {
        const user = await this.userRepository.findOneBy({
            id: createOrderDto.userId,
        });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado.');
        }
        const client = await this.clientRepository.findOneBy({
            id: createOrderDto.clientId,
        });
        if (!client) {
            throw new NotFoundException('Cliente não encontrado.');
        }
        const order = this.orderRepository.create({
            note: createOrderDto.note?.trim() || null,
            user,
            client,
        });
        const saved = await this.orderRepository.save(order);
        return this.findOne(saved.id);
    }
    async findAll(note, userId) {
        const filter = {};
        if (note?.trim()) {
            filter.note = ILike(`%${note.trim()}%`);
        }
        if (userId !== undefined) {
            filter.user = { id: userId };
        }
        return this.orderRepository.find({
            where: filter,
            relations: {
                user: true,
                client: true,
                items: {
                    product: true,
                },
            },
        });
    }
    async findOne(id) {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: {
                user: true,
                client: true,
                items: {
                    product: true,
                },
            },
        });
        if (!order) {
            throw new NotFoundException('Pedido não encontrado.');
        }
        return order;
    }
    async update(id, dto) {
        const order = await this.orderRepository.findOneBy({ id });
        if (!order) {
            throw new NotFoundException('Pedido não encontrado.');
        }
        if (dto.userId !== undefined) {
            const user = await this.userRepository.findOneBy({
                id: dto.userId,
            });
            if (!user) {
                throw new NotFoundException('Usuário não encontrado.');
            }
            order.user = user;
        }
        if (dto.clientId !== undefined) {
            const client = await this.clientRepository.findOneBy({
                id: dto.clientId,
            });
            if (!client) {
                throw new NotFoundException('Cliente não encontrado.');
            }
            order.client = client;
        }
        if (dto.note !== undefined) {
            order.note = dto.note.trim() || null;
        }
        await this.orderRepository.save(order);
        return this.findOne(id);
    }
    async remove(id) {
        const result = await this.orderRepository.delete(id);
        if (!result.affected) {
            throw new NotFoundException('Pedido não encontrado.');
        }
        return {
            message: 'Pedido removido com sucesso.',
        };
    }
};
OrderService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Order)),
    __param(1, InjectRepository(User)),
    __param(2, InjectRepository(Client)),
    __metadata("design:paramtypes", [Repository,
        Repository,
        Repository])
], OrderService);
export { OrderService };
//# sourceMappingURL=order.service.js.map