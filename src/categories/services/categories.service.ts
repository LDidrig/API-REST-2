// CONSEJO: CUANDO SE CONECTAN MODULOS DISTINTOS, SE DEBE HACER MEDIANTE COMPONENTES PARES (EJ:ProductsService y Categories Services, no cruzado)
// ADEMAS SI SE NECESITA MOSTRAR DESDE UNA ENTIDAD DE TYPEORM LOS DATOS DE OTRA ENTIDAD CON LA QUE SE RELACIONA, SE PUEDE USAR "relations" o algo asi.

import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  CATEGORIES_REPOSITORY,
  CategoriesRepository,
} from '../repositories/categories.repository';

import {
  PRODUCTS_REPOSITORY,
  ProductsRepository,
} from '../../products/repositories/products.repository';

import { PaginatedResult } from '../../common/pagination.types';

import { Category } from '../categories.types';

@Injectable()
export class CategoriesService {

  constructor(
    @Inject(CATEGORIES_REPOSITORY)
    private readonly categoriesRepository: CategoriesRepository,
    @Inject(PRODUCTS_REPOSITORY)
    private readonly productsRepository: ProductsRepository,
  ) {}

  async findAll(page?: number, limit?: number): Promise<PaginatedResult<Category>> {
    page = Math.max(page ?? 1, 1);
    limit = Math.min(limit ?? 10, 50);

    const allCategories = await this.categoriesRepository.findAll();
    const total = allCategories.length;
    const totalPages = Math.ceil(total / limit);

    const data = await this.categoriesRepository.findAll(page, limit);

    return {
      data,
      meta: { page, limit, total, totalPages },
    };
  }

  async findById(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findById(id);
    if (!category) throw new NotFoundException();
    return category;
  }

  async create(input: Omit<Category, 'id'>): Promise<Category> { 
    return await this.categoriesRepository.create(input);
  }

  async remove(id: number) {
    const products = await this.productsRepository.findAll();
    const hasProducts = products.some(p => p.categoryId === id);

    if (hasProducts) throw new ConflictException('Category has products');

    const category = await this.categoriesRepository.remove(id);
    if (!category) throw new NotFoundException();
    return category;
  }

  async findProducts(id: number) {
    const products = await this.productsRepository.findAll();
    return products.filter(p => p.categoryId == id);
  }
}