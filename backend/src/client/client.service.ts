import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Like, Repository } from 'typeorm';

import { Client } from './entities/client.entity.js';
import { User } from '../user/entities/user.entity.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateClientDto, userId: number) {
    const user = await this.userRepository.findOneBy({
      id: userId,
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const client = this.clientRepository.create({
      name: dto.name.trim(),
      email: dto.email?.trim().toLowerCase() || null,
      phone: dto.phone?.trim() || null,
      user,
    });

    const saved = await this.clientRepository.save(client);

    return this.findOne(saved.id, userId);
  }

  async findAll(userId: number, name?: string, email?: string, phone?: string) {
    const filter: FindOptionsWhere<Client> = {
      user: {
        id: userId,
      },
    };

    if (name?.trim()) {
      filter.name = Like(`%${name.trim()}%`);
    }

    if (email?.trim()) {
      filter.email = Like(`%${email.trim()}%`);
    }

    if (phone?.trim()) {
      filter.phone = Like(`%${phone.trim()}%`);
    }

    return this.clientRepository.find({
      where: filter,
      relations: {
        orders: true,
      },
      order: {
        name: 'ASC',
      },
    });
  }

  async findOne(id: number, userId: number): Promise<Client> {
    const client = await this.clientRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        orders: true,
      },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado.');
    }

    return client;
  }

  async update(id: number, dto: UpdateClientDto, userId: number) {
    const client = await this.clientRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado.');
    }

    if (dto.name !== undefined) {
      client.name = dto.name.trim();
    }

    if (dto.email !== undefined) {
      client.email = dto.email.trim().toLowerCase() || null;
    }

    if (dto.phone !== undefined) {
      client.phone = dto.phone.trim() || null;
    }

    await this.clientRepository.save(client);

    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number) {
    const client = await this.clientRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        orders: true,
      },
    });

    if (!client) {
      throw new NotFoundException('Cliente não encontrado.');
    }

    if (client.orders.length > 0) {
      throw new ConflictException(
        'Não é possível excluir um cliente que possui pedidos.',
      );
    }

    await this.clientRepository.remove(client);

    return {
      message: 'Cliente removido com sucesso.',
    };
  }
}
