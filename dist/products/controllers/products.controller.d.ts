import { ProductsService } from '../services/products.service';
import { CreateProductInput, Product, UpdateProductInput } from '../product.types';
import { PaginatedResult } from '../../common/pagination.types';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(name?: string, orderBy?: "name" | "price", order?: "asc" | "desc", page?: string, limit?: string): Promise<PaginatedResult<Product>>;
    updateStock(id: string, stock: number): Promise<Product>;
    findOne(id: string): Promise<Product>;
    create(body: CreateProductInput): Promise<Product>;
    update(id: string, body: UpdateProductInput): Promise<Product>;
    remove(id: string): Promise<Product>;
}
