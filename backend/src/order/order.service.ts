import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';

import { Order } from './entities/order.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Client } from '../client/entities/client.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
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

  async findAll(note?: string, userId?: number) {
    const filter: FindOptionsWhere<Order> = {};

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

  async findOne(id: number): Promise<Order> {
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

  async update(id: number, dto: UpdateOrderDto) {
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

  async remove(id: number) {
    const result = await this.orderRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    return {
      message: 'Pedido removido com sucesso.',
    };
  }
}
