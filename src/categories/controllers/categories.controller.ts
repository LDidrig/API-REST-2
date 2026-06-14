import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';

import { CategoriesService }
from '../services/categories.service';

@Controller('categories')
export class CategoriesController {

  constructor(
    private readonly categoriesService: CategoriesService,
  ) {}

  @Get()
findAll(
  @Query('page')
  page?: string,
  @Query('limit')
  limit?: string,
) {

  return this.categoriesService
    .findAll(
      page ? Number(page) : undefined,
      limit ? Number(limit) : undefined,
    );

}

  @Get(':id')
  findById(
    @Param('id', ParseIntPipe)
    id: number,
  ) {

    return this.categoriesService
      .findById(id);

  }

  @Post()
  create(
    @Body() body: {
      name: string;
    },
  ) {

    return this.categoriesService
      .create(body);

  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe)
    id: number,
  ) {

    return this.categoriesService
      .remove(id);

  }

  @Get(':id/products')
  findProducts(
    @Param('id', ParseIntPipe)
    id: number,
  ) {

    return this.categoriesService
      .findProducts(id);

  }

}