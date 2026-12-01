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
import { Injectable, NotFoundException, ConflictException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Client } from './entities/client.entity.js';
import { User } from '../user/entities/user.entity.js';
let ClientService = class ClientService {
    clientRepository;
    userRepository;
    constructor(clientRepository, userRepository) {
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
    }
    async create(createClientDto) {
        const user = await this.userRepository.findOneBy({
            id: createClientDto.userId,
        });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado.');
        }
        const client = this.clientRepository.create({
            name: createClientDto.name.trim(),
            email: createClientDto.email?.trim().toLowerCase() || null,
            phone: createClientDto.phone?.trim() || null,
            user,
        });
        const saved = await this.clientRepository.save(client);
        return this.findOne(saved.id);
    }
    async findAll(name, email, phone) {
        const filter = {};
        if (name?.trim()) {
            filter.name = ILike(`%${name.trim()}%`);
        }
        if (email?.trim()) {
            filter.email = ILike(`%${email.trim()}%`);
        }
        if (phone?.trim()) {
            filter.phone = ILike(`%${phone.trim()}%`);
        }
        return this.clientRepository.find({
            where: filter,
            relations: {
                user: true,
                orders: true,
            },
            order: {
                name: 'ASC',
            },
        });
    }
    async findOne(id) {
        const client = await this.clientRepository.findOne({
            where: { id },
            relations: {
                user: true,
                orders: true,
            },
        });
        if (!client) {
            throw new NotFoundException('Cliente não encontrado.');
        }
        return client;
    }
    async update(id, updateClientDto) {
        const client = await this.clientRepository.findOneBy({ id });
        if (!client) {
            throw new NotFoundException('Cliente não encontrado.');
        }
        if (updateClientDto.userId !== undefined) {
            const user = await this.userRepository.findOneBy({
                id: updateClientDto.userId,
            });
            if (!user) {
                throw new NotFoundException('Usuário não encontrado.');
            }
            client.user = user;
        }
        if (updateClientDto.name !== undefined) {
            client.name = updateClientDto.name.trim();
        }
        if (updateClientDto.email !== undefined) {
            client.email = updateClientDto.email.trim().toLowerCase() || null;
        }
        if (updateClientDto.phone !== undefined) {
            client.phone = updateClientDto.phone.trim() || null;
        }
        await this.clientRepository.save(client);
        return this.findOne(id);
    }
    async remove(id) {
        const client = await this.clientRepository.findOne({
            where: { id },
            relations: {
                orders: true,
            },
        });
        if (!client) {
            throw new NotFoundException('Cliente não encontrado.');
        }
        if (client.orders.length > 0) {
            throw new ConflictException('Não é possível excluir um cliente que possui pedidos.');
        }
        await this.clientRepository.remove(client);
        return {
            message: 'Cliente removido com sucesso.',
        };
    }
};
ClientService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Client)),
    __param(1, InjectRepository(User)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], ClientService);
export { ClientService };
//# sourceMappingURL=client.service.js.map