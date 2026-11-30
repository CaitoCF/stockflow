import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';

@Injectable()
export class UnitOfMeasureService {
  constructor(
    @InjectRepository(UnitOfMeasure)
    private readonly unitOfMeasureRepository: Repository<UnitOfMeasure>,
  ) {}

  async create(createUnitOfMeasureDto: CreateUnitOfMeasureDto) {
    const unit = this.unitOfMeasureRepository.create(createUnitOfMeasureDto);

    return await this.unitOfMeasureRepository.save(unit);
  }

  async findAll(name?: string, code?: string, symbol?: string) {
    const filter: FindOptionsWhere<UnitOfMeasure> = {};

    if (name?.trim()) {
      filter.name = ILike(`%${name.trim()}%`);
    }

    if (code?.trim()) {
      filter.code = ILike(`%${code.trim()}%`);
    }

    if (symbol?.trim()) {
      filter.symbol = ILike(`%${symbol.trim()}%`);
    }

    return await this.unitOfMeasureRepository.find({ 
      where: filter, 
      relations: {
        user: true
      },
    });
  }

  async findOne(id: number) {
    const unit = await this.unitOfMeasureRepository.findOne({
      where: { id },
      relations: {
        user: true
      },
    });

    if (!unit) {
      throw new NotFoundException('Usuário não encontrado;');
    }

    return unit;
  }

  async update(id: number, updateUnitOfMeasureDto: UpdateUnitOfMeasureDto) {
    const result = await this.unitOfMeasureRepository.update(
      id,
      updateUnitOfMeasureDto,
    );

    return await this.unitOfMeasureRepository.findOneBy({ id });
  }

  async remove(id: number) {
    const result = await this.unitOfMeasureRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Unidade de medida não encontrada.');
    }

    return { message: 'Unidade de medida removida com sucesso.' };
  }
}
