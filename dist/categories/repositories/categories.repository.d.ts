import { Category } from '../categories.types';
export declare const CATEGORIES_REPOSITORY = "CATEGORIES_REPOSITORY";
export interface CategoriesRepository {
    findAll(page?: number, limit?: number): Promise<Category[]>;
    findById(id: number): Promise<Category | undefined>;
    create(input: Omit<Category, 'id'>): Promise<Category>;
    remove(id: number): Promise<Category | undefined>;
}
