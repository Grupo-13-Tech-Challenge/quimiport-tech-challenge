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

  findAll(page: number, limit: number): Promise<IAdministrator[]> {
    return this.repository.find({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'ASC' },
    })
  }

  async findById(id: string): Promise<IAdministrator | null> {
    return this.repository.findOne({
      where: { id },
    })
  }

  async findByEmail(email: string): Promise<IAdministrator | null> {
    return this.repository.findOne({
      where: { email },
    })
  }

  async findByLogin(login: string): Promise<IAdministrator | null> {
    return this.repository.findOne({
      where: { login },
    })
  }

  async update(administrator: IAdministrator): Promise<IAdministrator> {
    return this.repository.save(administrator)
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id)
  }
}
