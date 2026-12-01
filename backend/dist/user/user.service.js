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
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import bcrypt from 'bcryptjs';
let UserService = class UserService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async create(createUserDto) {
        const user = this.userRepository.create({
            ...createUserDto,
            password: await bcrypt.hash(createUserDto.password, 12),
        });
        const saved = await this.userRepository.save(user);
        const { password, ...result } = saved;
        return result;
    }
    async findAll(name, email, phone, birthDate) {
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
        if (birthDate) {
            filter.birthDate = birthDate;
        }
        return await this.userRepository.find({
            where: filter,
            relations: {
                orders: true,
                products: true,
            },
        });
    }
    async findOne(id) {
        const user = await this.userRepository.findOne({
            where: { id },
            relations: {
                orders: true,
                products: true,
            },
        });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado;');
        }
        return user;
    }
    async update(id, updateUserDto) {
        const user = await this.userRepository.update(id, updateUserDto);
        return await this.userRepository.findOneBy({ id });
    }
    async remove(id) {
        const result = await this.userRepository.delete(id);
        if (!result.affected) {
            throw new NotFoundException('Usuário não encontrado.');
        }
        return { message: 'Usuário removido com sucesso.' };
    }
};
UserService = __decorate([
    Injectable(),
    __param(0, InjectRepository(User)),
    __metadata("design:paramtypes", [Repository])
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map