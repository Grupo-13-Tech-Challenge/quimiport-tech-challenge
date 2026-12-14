import type { IAdministrator } from '@/domain/models/administrator.interface'
import type { IAdministratorRepository } from '@/domain/repositories/administrator.repository.interface'
import { Administrator } from '@/domain/entities/administrator.entity'
import { appDataSource } from '@/infrastructure/database/typeorm'
import type { Repository } from 'typeorm'

export class AdministratorRepository implements IAdministratorRepository {
  private repository: Repository<Administrator>

  constructor() {
    this.repository = appDataSource.getRepository(Administrator)
  }

  async findByLogin(login: string): Promise<IAdministrator | null> {
    return this.repository.findOne({
      where: { login },
    })
  }
}
