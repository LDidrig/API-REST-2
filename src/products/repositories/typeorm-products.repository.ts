import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { ProductEntity } from '../product.entity';
import { ProductsRepository } from './products.repository';
import { Product, CreateProductInput, UpdateProductInput } from '../product.types';

@Injectable()
export class TypeOrmProductsRepository implements ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private repo: Repository<ProductEntity>,
  ) {}

  findAll(
    name?: string,
    orderBy?: 'name' | 'price',
    order?: 'asc' | 'desc',
    page?: number,
    limit?: number,
  ): Promise<Product[]> {
    const realPage = page ?? 1;
    const realLimit = limit ?? 10;

    return this.repo.find({
      where: name ? { name: ILike(`%${name}%`) } : {},
      order: orderBy ? { [orderBy]: order ?? 'asc' } : {},
      skip: (realPage - 1) * realLimit,
      take: realLimit,
    });
  }

  async findById(id: number): Promise<Product | undefined> {
    const entity = await this.repo.findOneBy({ id });
    return entity ?? undefined;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const entity = this.repo.create(input);
    return this.repo.save(entity);
  }

  async update(id: number, input: UpdateProductInput): Promise<Product | undefined> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return undefined;
    Object.assign(entity, input);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<Product | undefined> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return undefined;
    return this.repo.remove(entity);
  }

  async updateStock(id: number, stock: number): Promise<Product | undefined> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return undefined;
    entity.stock = entity.stock - stock;
    return this.repo.save(entity);
  }
}