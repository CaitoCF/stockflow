import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Like, Repository } from 'typeorm';

import { Order } from './entities/order.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Client } from '../client/entities/client.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
import { OrderStatus } from '../common/enums/order-status.enum.js';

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

  async create(dto: CreateOrderDto, userId: number) {
    const user = await this.userRepository.findOneBy({
      id: userId,
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const client = await this.clientRepository.findOne({
      where: {
        id: dto.clientId,
        user: {
          id: userId,
        },
      },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado.');
    }

    const order = this.orderRepository.create({
      note: dto.note?.trim() || null,
      orderDate: dto.orderDate,
      totalPrice: 0,
      user,
      client,
      status: dto.status ?? OrderStatus.PENDING,
    });

    const saved = await this.orderRepository.save(order);

    return this.findOne(saved.id, userId);
  }

  async findAll(userId: number, note?: string) {
    const filter: FindOptionsWhere<Order> = {
      user: {
        id: userId,
      },
    };

    if (note?.trim()) {
      filter.note = Like(`%${note.trim()}%`);
    }

    return this.orderRepository.find({
      where: filter,
      relations: {
        user: true,
        client: true,
        items: {
          product: {
            unitOfMeasure: true,
          },
          unitOfMeasure: true,
        },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number, userId: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        user: true,
        client: true,
        items: {
          product: {
            unitOfMeasure: true,
          },
          unitOfMeasure: true,
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    return order;
  }

  async update(id: number, dto: UpdateOrderDto, userId: number) {
    const order = await this.orderRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    if (dto.clientId !== undefined) {
      const client = await this.clientRepository.findOne({
        where: {
          id: dto.clientId,
          user: {
            id: userId,
          },
        },
      });

      if (!client) {
        throw new NotFoundException('Cliente não encontrado.');
      }

      order.client = client;
    }

    if (dto.note !== undefined) {
      order.note = dto.note.trim() || null;
    }

    if (dto.status !== undefined) {
      order.status = dto.status;
    }

    await this.orderRepository.save(order);

    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number) {
    const order = await this.orderRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado.');
    }

    await this.orderRepository.remove(order);

    return {
      message: 'Pedido removido com sucesso.',
    };
  }
}