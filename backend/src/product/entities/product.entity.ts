import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';
import type { UnitOfMeasure } from '../../unit-of-measure/entities/unit-of-measure.entity.js';
import type { User } from '../../user/entities/user.entity.js';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'real' })
  defaultPrice: number;

  @Column({ type: 'integer', nullable: true })
  unitOfMeasureId: number | null;

  @ManyToOne('UnitOfMeasure', 'products', {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'unitOfMeasureId' })
  unitOfMeasure: Relation<UnitOfMeasure>;

  @Column({ type: 'integer', nullable: false })
  userId: number;

  @ManyToOne('User', 'products', {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'userId' })
  user: Relation<User> | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
