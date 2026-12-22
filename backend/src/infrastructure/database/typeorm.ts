import { Administrator } from '@/domain/entities/administrator.entity'
import { Dispatcher } from '@/domain/entities/dispatcher.entity'
import { Operator } from '@/domain/entities/operator.entity'
import { ChemicalCargo } from '@/domain/entities/chemical-cargo.entity'
import { ChemicalProduct } from '@/domain/entities/chemical-product.entity'
import { env } from '@/env'
import { DataSource } from 'typeorm'

export const appDataSource = new DataSource({
  type: 'postgres',
  host: env.DATABASE_HOST,
  port: env.DATABASE_PORT,
  username: env.DATABASE_USER,
  password: env.DATABASE_PASSWORD,
  entities: [
    ChemicalProduct,
    ChemicalCargo,
    Administrator,
    Operator,
    Dispatcher,
  ],
  database: env.DATABASE_NAME,
  logging: env.NODE_ENV === 'development',
})

appDataSource
  .initialize()
  .then(() => {
    console.log('Database with typeorm connected')
  })
  .catch((error) => {
    console.error('Error connecting to database typeorm', error)
  })
