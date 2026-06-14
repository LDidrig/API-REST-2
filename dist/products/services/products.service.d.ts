import { CreateProductInput, Product, UpdateProductInput } from '../product.types';
import { ProductsRepository } from '../repositories/products.repository';
import { PaginatedResult } from '../../common/pagination.types';
import { CategoriesRepository } from '../../categories/repositories/categories.repository';
export declare class ProductsService {
    private readonly productsRepository;
    private readonly categoriesRepository;
    constructor(productsRepository: ProductsRepository, categoriesRepository: CategoriesRepository);
    findAll(name?: string, orderBy?: "name" | "price", order?: "asc" | "desc", page?: number, limit?: number): Promise<PaginatedResult<Product>>;
    findOne(id: number): Promise<Product>;
    create(input: CreateProductInput): Promise<Product>;
    update(id: number, input: UpdateProductInput): Promise<Product>;
    remove(id: number): Promise<Product>;
    updateStock(id: number, stock: number): Promise<Product>;
}
