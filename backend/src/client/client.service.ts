import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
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

  async create(createClientDto: CreateClientDto) {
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

  async findAll(name?: string, email?: string, phone?: string) {
    const filter: FindOptionsWhere<Client> = {};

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

  async findOne(id: number): Promise<Client> {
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

  async update(id: number, updateClientDto: UpdateClientDto) {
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

  async remove(id: number) {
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
