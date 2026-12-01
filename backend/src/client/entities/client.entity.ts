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
import type { Order } from '../../order/entities/order.entity.js';
import type { User } from '../../user/entities/user.entity.js';

@Entity()
export class Client {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email!: string | null;

  @Column({ type: 'varchar', length: 11, nullable: true })
  phone!: string | null;

  @ManyToOne('User', 'clients', {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;

  @RelationId((client: Client) => client.user)
  userId!: number;

  @OneToMany('Order', 'client')
  orders!: Relation<Order[]>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
