import { Repository } from 'typeorm';
import { ProductEntity } from '../product.entity';
import { ProductsRepository } from './products.repository';
import { Product, CreateProductInput, UpdateProductInput } from '../product.types';
export declare class TypeOrmProductsRepository implements ProductsRepository {
    private repo;
    constructor(repo: Repository<ProductEntity>);
    findAll(name?: string, orderBy?: 'name' | 'price', order?: 'asc' | 'desc', page?: number, limit?: number): Promise<Product[]>;
    findById(id: number): Promise<Product | undefined>;
    create(input: CreateProductInput): Promise<Product>;
    update(id: number, input: UpdateProductInput): Promise<Product | undefined>;
    remove(id: number): Promise<Product | undefined>;
    updateStock(id: number, stock: number): Promise<Product | undefined>;
}
