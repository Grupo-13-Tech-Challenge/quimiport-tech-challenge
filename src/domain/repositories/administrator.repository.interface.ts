import type { IAdministrator } from '@/domain/models/administrator.interface'

export interface IAdministratorRepository {
  findByLogin(login: string): Promise<IAdministrator | null>
}
