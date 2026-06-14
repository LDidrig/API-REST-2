import { Injectable } from '@nestjs/common';

import {
  CategoriesRepository
} from './categories.repository';

import { Category } from '../categories.types';

@Injectable()
export class InMemoryCategoriesRepository
implements CategoriesRepository {

  private categories: Category[] = [];

  private nextId = 1;

  async findAll(
  page?: number,
  limit?: number,
): Promise<Category[]> {

  page = Math.max(page ?? 1, 1);

  limit = Math.min(limit ?? 10, 50);

  const start =
    (page - 1) * limit;

  const end =
    start + limit;

  return this.categories.slice(
    start,
    end,
  );

}

  async findById(
    id: number
  ): Promise<Category | undefined> {

    return this.categories.find(
      c => c.id === id
    );

  }

  async create(
    input: Omit<Category, 'id'>
  ): Promise<Category> {

    const category = {
      id: this.nextId++,
      ...input,
    };

    this.categories.push(category);

    return category;

  }

  async remove(
    id: number
  ): Promise<Category | undefined> {

    const index =
      this.categories.findIndex(
        c => c.id === id
      );

    if (index < 0) {
      return undefined;
    }

    return this.categories.splice(
      index,
      1,
    )[0];

  }

}