import type { IDispatcher } from '@/domain/models/dispatcher.interface'

export interface IDispatcherRepository {
  findAll(page: number, limit: number, login?: string): Promise<IDispatcher[]>
  findById(id: string): Promise<IDispatcher | null>
  findByEmail(email: string): Promise<IDispatcher | null>
  findByLogin(login: string): Promise<IDispatcher | null>
  create(dispatcher: IDispatcher): Promise<IDispatcher>
  update(dispatcher: IDispatcher): Promise<IDispatcher>
  delete(id: string): Promise<void>
}
