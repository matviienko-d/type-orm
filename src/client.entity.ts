import {
  Column,
  CreateDateColumn,
  Entity, ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Person } from './shared/person.entity';
import { Transaction } from './transaction.entity';
import { Banker } from './banker.entity';

@Entity('client')
export class Client extends Person {
  @Column({ type: 'numeric' })
  balance: number;

  @Column({
    unique: true,
    length: 10,
  })
  card_number: string;

  @Column({ default: true, name: 'active' })
  isActive: boolean;

  @Column({ type: 'simple-json'})
  additional_info: string;

  @Column({ type: 'simple-array' })
  family_members: string[];

  @OneToMany(() => Transaction, (transaction) => transaction.client, { onDelete: 'CASCADE' })
  transactions: Transaction[];

  @ManyToMany(() => Banker)
  bankers: Banker[];
}
