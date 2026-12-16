import type { IAdministrator } from '@/domain/models/administrator.interface'

export interface IAdministratorRepository {
  findAll(page: number, limit: number): Promise<IAdministrator[]>
  findByLogin(login: string): Promise<IAdministrator | null>
}
