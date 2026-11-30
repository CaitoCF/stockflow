import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';

@Controller('unit-of-measure')
export class UnitOfMeasureController {
  constructor(private readonly unitOfMeasureService: UnitOfMeasureService) {}

  @Post()
  create(@Body() createUnitOfMeasureDto: CreateUnitOfMeasureDto) {
    return this.unitOfMeasureService.create(createUnitOfMeasureDto);
  }

  @Get()
  findAll(
    @Query('name') name?: string,
    @Query('code') code?: string,
    @Query('symbol') symbol?: string,
  ) {
    return this.unitOfMeasureService.findAll(name, code, symbol);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.unitOfMeasureService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUnitOfMeasureDto: UpdateUnitOfMeasureDto) {
    return this.unitOfMeasureService.update(id, updateUnitOfMeasureDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.unitOfMeasureService.remove(id);
  }
}
