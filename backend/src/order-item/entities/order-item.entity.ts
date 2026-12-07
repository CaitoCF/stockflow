import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import type { Order } from '../../order/entities/order.entity.js';
import type { Product } from '../../product/entities/product.entity.js';
import { UnitOfMeasure } from '../../unit-of-measure/entities/unit-of-measure.entity.js';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  quantity: number;

  @Column({ type: 'real' })
  unitPrice: number;

  @Column({ type: 'real' })
  subtotal: number;

  @Column()
  productId!: number;

  @ManyToOne('Product')
  product!: Relation<Product>;

  @Column({ type: 'integer', nullable: true })
  unitOfMeasureId: number | null;

  @ManyToOne(() => UnitOfMeasure, unit => unit.orderItems, {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'unitOfMeasureId' })
  unitOfMeasure: Relation<UnitOfMeasure> | null;

  @Column({ type: 'integer' })
  orderId!: number;

  @ManyToOne('Order', 'items', {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order!: Relation<Order>;

  @Column({ type: 'date', nullable: true })
  expirationDate!: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
