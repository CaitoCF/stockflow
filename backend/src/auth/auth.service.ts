import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../user/entities/user.entity.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('LOWER(user.email) = LOWER(:email)', {
        email: dto.email.trim(),
      })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    const storedPassword = user.password;
    const isHash = /^\$2[aby]\$\d{2}\$/.test(storedPassword);

    const passwordValid = isHash
      ? await bcrypt.compare(dto.password, storedPassword)
      : dto.password === storedPassword;

    if (!passwordValid) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    if (!isHash) {
      user.password = await bcrypt.hash(dto.password, 12);
      await this.userRepository.save(user);
    }

    const payload = {
      sub: user.id,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }
}
