import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { Person } from './shared/person.entity';
import { Client } from './client.entity';

@Entity('banker')
export class Banker extends Person {
  @Column({
    unique: true,
    length: 10,
  })
  employee_number: string;

  @ManyToMany(() => Client)
  @JoinTable({
    name: 'banker_client',
    joinColumn: {
      name: 'banker',
      referencedColumnName: 'id'
    },
    inverseJoinColumn: {
      name: 'client',
      referencedColumnName: 'id'
    }
  })
  clients: Client[];
}
