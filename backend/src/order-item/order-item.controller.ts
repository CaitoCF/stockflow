import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  ParseFloatPipe,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { OrderItemService } from './order-item.service.js';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';

@Controller('order-item')
export class OrderItemController {
  constructor(private readonly orderItemService: OrderItemService) {}

  @Post(':orderId')
  create(
    @Param('orderId', ParseIntPipe) orderId: number,
    @Body() createOrderItemDto: CreateOrderItemDto,
  ) {
    return this.orderItemService.create(orderId, createOrderItemDto);
  }

  @Get()
  findAll(
    @Query('quantity', new ParseFloatPipe({ optional: true }))
    quantity?: number,
    @Query('unitPrice', new ParseFloatPipe({ optional: true }))
    unitPrice?: number,
    @Query('subtotal', new ParseFloatPipe({ optional: true }))
    subtotal?: number,
    @Query('productId', new ParseIntPipe({ optional: true }))
    productId?: number,
    @Query('orderId', new ParseIntPipe({ optional: true })) orderId?: number,
    @Query('expirationDate') expirationDate?: string,
  ) {
    if (expirationDate) {
      const date = new Date(`${expirationDate}T00:00:00.000Z`);

      if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== expirationDate
      ) {
        throw new BadRequestException(
          'Data de validade inválida. Utilize YYYY-MM-DD.',
        );
      }
    }

    return this.orderItemService.findAll(
      quantity,
      unitPrice,
      subtotal,
      productId,
      orderId,
      expirationDate,
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orderItemService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrderItemDto: UpdateOrderItemDto,
  ) {
    return this.orderItemService.update(id, updateOrderItemDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.orderItemService.remove(id);
  }
}
