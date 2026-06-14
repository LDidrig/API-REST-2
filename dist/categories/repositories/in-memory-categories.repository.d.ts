import { CategoriesRepository } from './categories.repository';
import { Category } from '../categories.types';
export declare class InMemoryCategoriesRepository implements CategoriesRepository {
    private categories;
    private nextId;
    findAll(page?: number, limit?: number): Promise<Category[]>;
    findById(id: number): Promise<Category | undefined>;
    create(input: Omit<Category, 'id'>): Promise<Category>;
    remove(id: number): Promise<Category | undefined>;
}
