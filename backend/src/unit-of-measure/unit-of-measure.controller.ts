import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ParseIntPipe,
    Query,
} from '@nestjs/common';

import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@Controller('unit-of-measure')
export class UnitOfMeasureController {
  constructor(private readonly unitOfMeasureService: UnitOfMeasureService) {}

  @Post()
  create(
    @Body() dto: CreateUnitOfMeasureDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.unitOfMeasureService.create(dto, userId);
  }

  @Get()
  findAll(
    @CurrentUser('id') userId: number,
    @Query('name') name?: string,
    @Query('code') code?: string,
    @Query('symbol') symbol?: string,
  ) {
    return this.unitOfMeasureService.findAll(userId, name, code, symbol);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.unitOfMeasureService.findOne(id, userId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUnitOfMeasureDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.unitOfMeasureService.update(id, dto, userId);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.unitOfMeasureService.remove(id, userId);
  }
}