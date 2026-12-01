import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';

@Injectable()
export class OrderItemService {
  constructor(
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(orderId: number, createOrderItemDto: CreateOrderItemDto) {
    const order = await this.orderRepository.findOneBy({ id: orderId });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    const product = await this.productRepository.findOneBy({
      id: createOrderItemDto.productId,
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    const subtotal = Number((createOrderItemDto.quantity * createOrderItemDto.unitPrice).toFixed(2));

    const orderItem = this.orderItemRepository.create({
      quantity: createOrderItemDto.quantity,
      unitPrice: createOrderItemDto.unitPrice,
      subtotal,
      expirationDate: createOrderItemDto.expirationDate ?? null,
      productId: product.id,
      product,
      orderId: order.id,
      order,
    });

    const saved = await this.orderItemRepository.save(orderItem);

    return this.findOne(saved.id);
  }

  async findAll(
    quantity?: number,
    unitPrice?: number,
    subtotal?: number,
    productId?: number,
    orderId?: number,
    expirationDate?: string,
  ) {
    const filter: FindOptionsWhere<OrderItem> = {};

    if (quantity !== undefined) {
      filter.quantity = quantity;
    }

    if (unitPrice !== undefined) {
      filter.unitPrice = unitPrice;
    }

    if (subtotal !== undefined) {
      filter.subtotal = subtotal;
    }

    if (productId !== undefined) {
      filter.productId = productId;
    }

    if (orderId !== undefined) {
      filter.orderId = orderId;
    }

    if (expirationDate) {
      filter.expirationDate = expirationDate;
    }

    return this.orderItemRepository.find({
      where: filter,
      relations: {
        product: true,
        order: {
          user: true,
        },
      },
    });
  }

  async findOne(id: number): Promise<OrderItem> {
    const orderItem = await this.orderItemRepository.findOne({
      where: { id },
      relations: {
        product: true,
        order: {
          user: true,
        },
      },
    });

    if (!orderItem) {
      throw new NotFoundException('Item do pedido não encontrado');
    }

    return orderItem;
  }

  async update(id: number, UpdateOrderItemDto: UpdateOrderItemDto) {
    const orderItem = await this.orderItemRepository.findOne({
      where: { id },
      relations: {
        product: true,
        order: true,
      },
    });

    if (!orderItem) {
      throw new NotFoundException('Item do pedido não encontrado');
    }

    if (UpdateOrderItemDto.productId !== undefined) {
      const product = await this.productRepository.findOneBy({
        id: UpdateOrderItemDto.productId,
      });

      if (!product) {
        throw new NotFoundException('Produto não encontrado');
      }

      orderItem.productId = product.id;
      orderItem.product = product;
    }

    if (UpdateOrderItemDto.quantity !== undefined) {
      orderItem.quantity = UpdateOrderItemDto.quantity;
    }

    if (UpdateOrderItemDto.unitPrice !== undefined) {
      orderItem.unitPrice = UpdateOrderItemDto.unitPrice;
    }

    if (UpdateOrderItemDto.expirationDate !== undefined) {
      orderItem.expirationDate = UpdateOrderItemDto.expirationDate;
    }

    orderItem.subtotal = Number(
      (orderItem.quantity * orderItem.unitPrice).toFixed(2),
    );

    await this.orderItemRepository.save(orderItem);

    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.orderItemRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Item do pedido não encontrado');
    }

    return {
      message: 'Item removido do pedido com sucesso',
    };
  }
}
