import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';
import { UnitOfMeasure } from '../unit-of-measure/entities/unit-of-measure.entity.js';

@Injectable()
export class OrderItemService {
  constructor(
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    
    @InjectRepository(UnitOfMeasure)
    private readonly unitOfMeasureRepository: Repository<UnitOfMeasure>,
  ) {}

  async create(orderId: number, dto: CreateOrderItemDto) {
    const order = await this.orderRepository.findOneBy({ id: orderId });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    const product = await this.productRepository.findOneBy({
      id: dto.productId,
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    let unitOfMeasure: UnitOfMeasure | null = null;

    if (dto.unitOfMeasureId != null) {
      unitOfMeasure = await this.unitOfMeasureRepository.findOneBy({
        id: dto.unitOfMeasureId,
      });

      if (!unitOfMeasure) {
        throw new NotFoundException('Unidade de medida não encontrada');
      }
    }

    const subtotal = Number(
      (dto.quantity * dto.unitPrice).toFixed(2),
    );

    const orderItem = this.orderItemRepository.create({
      quantity: dto.quantity,
      unitPrice: dto.unitPrice,
      subtotal,
      expirationDate: dto.expirationDate ?? null,
      productId: product.id,
      product,
      unitOfMeasureId: unitOfMeasure?.id ?? null,
      unitOfMeasure,
      orderId: order.id,
      order,
    });

    const saved = await this.orderItemRepository.save(orderItem);

    await this.recalculateOrderTotal(orderId);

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
        unitOfMeasure: true,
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
        unitOfMeasure: true,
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

  async update(id: number, dto: UpdateOrderItemDto) {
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

    if (dto.productId !== undefined) {
      const product = await this.productRepository.findOneBy({
        id: dto.productId,
      });

      if (!product) {
        throw new NotFoundException('Produto não encontrado');
      }

      orderItem.productId = product.id;
      orderItem.product = product;
    }

    if (dto.quantity !== undefined) {
      orderItem.quantity = dto.quantity;
    }

    if (dto.unitPrice !== undefined) {
      orderItem.unitPrice = dto.unitPrice;
    }

    if (dto.expirationDate !== undefined) {
      orderItem.expirationDate = dto.expirationDate;
    }

    if (dto.unitOfMeasureId !== undefined) {
      if (dto.unitOfMeasureId === null) {
        orderItem.unitOfMeasureId = null;
        orderItem.unitOfMeasure = null;
      } else {
        const unitOfMeasure = await this.unitOfMeasureRepository.findOneBy({
          id: dto.unitOfMeasureId,
        });

        if (!unitOfMeasure) {
          throw new NotFoundException('Unidade de medida não encontrada');
        }

        orderItem.unitOfMeasureId = unitOfMeasure.id;
        orderItem.unitOfMeasure = unitOfMeasure;
      }
    }

    orderItem.subtotal = Number(
      (orderItem.quantity * orderItem.unitPrice).toFixed(2),
    );

    await this.orderItemRepository.save(orderItem);

    await this.recalculateOrderTotal(orderItem.orderId);

    return this.findOne(id);
  }

  async remove(id: number) {
    const orderItem = await this.orderItemRepository.findOneBy({ id });

    if (!orderItem) {
      throw new NotFoundException('Item do pedido não encontrado');
    }

    const orderId = orderItem.orderId;

    await this.orderItemRepository.remove(orderItem);

    await this.recalculateOrderTotal(orderId);

    return {
      message: 'Item removido do pedido com sucesso',
    };
  }

  private async recalculateOrderTotal(orderId: number): Promise<void> {
    const result = await this.orderItemRepository
      .createQueryBuilder('item')
      .select('COALESCE(SUM(item.subtotal), 0)', 'total')
      .where('item.orderId = :orderId', { orderId })
      .getRawOne<{ total: number | string }>();

    await this.orderRepository.update(orderId, {
      totalPrice: Number(result?.total ?? 0),
    });
  }
}
