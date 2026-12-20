import type { IOperator } from '@/domain/models/operator.interface'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('operator')
export class Operator implements IOperator {
  @PrimaryGeneratedColumn('uuid', {
    name: 'id',
  })
  id?: string

  @Column({
    name: 'name',
    type: 'varchar',
  })
  name: string

  @Column({
    name: 'email',
    type: 'varchar',
  })
  email: string

  @Column({
    name: 'login',
    type: 'varchar',
  })
  login: string

  @Column({
    name: 'password',
    type: 'varchar',
  })
  password: string

  @Column({
    name: 'created_at',
    type: 'timestamp without time zone',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt?: Date

  @Column({
    name: 'updated_at',
    type: 'timestamp without time zone',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt?: Date
}
