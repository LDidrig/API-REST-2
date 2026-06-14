import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryEntity } from '../category.entity';
import { CategoriesRepository } from './categories.repository';
import { Category } from '../categories.types';

@Injectable()
export class TypeOrmCategoriesRepository implements CategoriesRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private repo: Repository<CategoryEntity>,
  ) {}

  findAll(page?: number, limit?: number): Promise<Category[]> {
    const realPage = page ?? 1;
    const realLimit = limit ?? 10;

    return this.repo.find({
      skip: (realPage - 1) * realLimit,
      take: realLimit,
    });
  }

  async findById(id: number): Promise<Category | undefined> {
    const entity = await this.repo.findOneBy({ id });
    return entity ?? undefined;
  }

  async create(input: Omit<Category, 'id'>): Promise<Category> {
    const entity = this.repo.create(input);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<Category | undefined> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return undefined;
    return this.repo.remove(entity);
  }
}