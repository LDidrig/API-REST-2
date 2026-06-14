import { CategoriesRepository } from '../repositories/categories.repository';
import { ProductsRepository } from '../../products/repositories/products.repository';
import { PaginatedResult } from '../../common/pagination.types';
import { Category } from '../categories.types';
export declare class CategoriesService {
    private readonly categoriesRepository;
    private readonly productsRepository;
    constructor(categoriesRepository: CategoriesRepository, productsRepository: ProductsRepository);
    findAll(page?: number, limit?: number): Promise<PaginatedResult<Category>>;
    findById(id: number): Promise<Category>;
    create(input: Omit<Category, 'id'>): Promise<Category>;
    remove(id: number): Promise<Category>;
    findProducts(id: number): Promise<import("../../products/product.types").Product[]>;
}
