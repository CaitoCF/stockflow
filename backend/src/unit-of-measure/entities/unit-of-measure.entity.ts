import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, type Relation } from 'typeorm';
import { User } from '../../user/entities/user.entity.js';
import { OrderItem } from '../../order-item/entities/order-item.entity.js';

@Entity('units_of_measure')
export class UnitOfMeasure {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  code!: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  symbol!: string | null;

  @Column({ type: 'integer', nullable: true })
  userId: number | null;

  @ManyToOne('User', 'unitsOfMeasure', {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'userId' })
  user: Relation<User> | null;

  @Column({ default: true })
  isActive!: boolean;

  @OneToMany(() => OrderItem, orderItem => orderItem.unitOfMeasure)
  orderItems: Relation<OrderItem[]>;
}