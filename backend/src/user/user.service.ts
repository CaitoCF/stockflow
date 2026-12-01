import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create({
      ...createUserDto,
      password: await bcrypt.hash(createUserDto.password, 12),
    });

    const saved = await this.userRepository.save(user);

    const { password, ...result } = saved;

    return result;
  }

  async findAll(
    name?: string,
    email?: string,
    phone?: string,
    birthDate?: string,
  ) {
    const filter: FindOptionsWhere<User> = {};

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

  async findOne(id: number): Promise<User> {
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

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.update(id, updateUserDto);

    return await this.userRepository.findOneBy({ id });
  }

  async remove(id: number) {
    const result = await this.userRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return { message: 'Usuário removido com sucesso.' };
  }
}
