import type { IDispatcher } from '@/domain/models/dispatcher.interface'

export interface IDispatcherRepository {
  findByEmail(email: string): Promise<IDispatcher | null>
  findByLogin(login: string): Promise<IDispatcher | null>
  create(dispatcher: IDispatcher): Promise<IDispatcher>
}
