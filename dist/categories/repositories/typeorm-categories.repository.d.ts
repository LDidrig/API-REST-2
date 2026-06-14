import { Repository } from 'typeorm';
import { CategoryEntity } from '../category.entity';
import { CategoriesRepository } from './categories.repository';
import { Category } from '../categories.types';
export declare class TypeOrmCategoriesRepository implements CategoriesRepository {
    private repo;
    constructor(repo: Repository<CategoryEntity>);
    findAll(page?: number, limit?: number): Promise<Category[]>;
    findById(id: number): Promise<Category | undefined>;
    create(input: Omit<Category, 'id'>): Promise<Category>;
    remove(id: number): Promise<Category | undefined>;
}
