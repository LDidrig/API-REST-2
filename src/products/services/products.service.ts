import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from '../product.types';
import {
  PRODUCTS_REPOSITORY,
  ProductsRepository,
} from '../repositories/products.repository';
import { PaginatedResult }
from '../../common/pagination.types';
import {
  CATEGORIES_REPOSITORY,
  CategoriesRepository,
} from '../../categories/repositories/categories.repository'

@Injectable()
export class ProductsService {
  constructor(
    @Inject(PRODUCTS_REPOSITORY)
    private readonly productsRepository: ProductsRepository,
    @Inject(CATEGORIES_REPOSITORY)
    private readonly categoriesRepository: CategoriesRepository,
  ) {}

  async findAll(
    name?: string,
    orderBy?: "name" | "price",
    order?: "asc" | "desc",
    page?: number,
    limit?: number,
  ): Promise<PaginatedResult<Product>> {

    page = Math.max(page ?? 1, 1);
    limit = Math.min(limit ?? 10, 50);

    const allProducts = await this.productsRepository.findAll(name, orderBy, order);
    const total = allProducts.length;
    const totalPages = Math.ceil(total / limit);

    const data = await this.productsRepository.findAll(name, orderBy, order, page, limit);

    return {
      data,
      meta: { page, limit, total, totalPages },
    };
  }

  async findOne(id: number) {
    const product = await this.productsRepository.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(input: CreateProductInput) {
    const category = await this.categoriesRepository.findById(input.categoryId);
    if (!category) throw new BadRequestException('Invalid Category Id');
    return await this.productsRepository.create(input);
  }

  async update(id: number, input: UpdateProductInput) {
    const product = await this.productsRepository.update(id, input);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async remove(id: number) {
    const product = await this.productsRepository.remove(id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async updateStock(id: number, stock: number) {
    const product = await this.productsRepository.updateStock(id, stock);
    if (!product) throw new NotFoundException('Product not found');
    if (product.stock < 0) throw new BadRequestException('Stock insuficiente');
    return product;
  }
}

