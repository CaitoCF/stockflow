import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { User } from '../../user/entities/user.entity.js';

@Entity('units_of_measure')
export class UnitOfMeasure {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, length: 20 })
    code: string;

    @Column({ length: 80 })
    name: string;

    @Column({ length: 10 })
    symbol: string;

    @Column({ type: 'integer', nullable: true })
    userId: number | null;

    @ManyToOne('User', 'unitsOfMeasure', {
        nullable: true,
        onDelete: 'RESTRICT',
    })
    @JoinColumn({ name: 'userId' })
    user: Relation<User> | null;

    @Column({ default: true })
    isActive: boolean;
}