import type { IAdministrator } from '@/domain/models/administrator.interface'

export interface IAdministratorRepository {
  findAll(page: number, limit: number): Promise<IAdministrator[]>
  findById(id: string): Promise<IAdministrator | null>
  findByEmail(email: string): Promise<IAdministrator | null>
  findByLogin(login: string): Promise<IAdministrator | null>
  update(administrator: IAdministrator): Promise<IAdministrator>
  delete(id: string): Promise<void>
}
