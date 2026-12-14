import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';
import type { User } from '../../user/entities/user.entity.js';
import type { OrderItem } from '../../order-item/entities/order-item.entity.js';
import { Client } from '../../client/entities/client.entity.js';
import { OrderStatus } from '../../common/enums/order-status.enum.js';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text', nullable: true })
  note!: string | null;

  @Column({ type: 'date', nullable: false })
  orderDate!: string | null;

  @Column({
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: 0,
    transformer: {
      to: (value: number) => value,
      from: (value: string | number) => Number(value),
    },
  })
  totalPrice: number;

  @Column({ type: 'integer' })
  userId!: number;

  @ManyToOne('User', 'orders', {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;

  @OneToMany('OrderItem', 'order')
  items!: Relation<OrderItem[]>;

  @RelationId((order: Order) => order.client)
  clientId!: number;

  @ManyToOne('Client', 'orders', {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'clientId' })
  client!: Relation<Client>;

  @Column({
    type: 'varchar',
    length: 30,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
