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

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  quantity: number;

  @Column({ type: 'real' })
  unitPrice: number;

  @Column({ type: 'real' })
  subtotal: number;

  @Column()
  productId!: string;

  @ManyToOne('Product')
  product!: Relation<Product>;

  @Column({ type: 'integer' })
  orderId!: number;

  @ManyToOne('Order', 'items', {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order!: Relation<Order>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
