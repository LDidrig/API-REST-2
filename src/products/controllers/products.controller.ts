import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Patch
} from '@nestjs/common';
import { ProductsService } from '../services/products.service';
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from '../product.types';
import { PaginatedResult } from '../../common/pagination.types';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query('name') name?: string,
    @Query('orderBy') orderBy?: "name" | "price",
    @Query('order') order?: "asc" | "desc",
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ): Promise<PaginatedResult<Product>> {  
    return this.productsService.findAll(
      name,
      orderBy,
      order,
      page ? Number(page) : undefined,
      limit ? Number(limit) : undefined,
    );
  }

  @Patch(':id/stock')  
  updateStock(@Param('id') id: string, @Body('stock') stock: number): Promise<Product> {  
    return this.productsService.updateStock(Number(id), stock);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Product> {  
    return this.productsService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: CreateProductInput): Promise<Product> {  
    return this.productsService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: UpdateProductInput): Promise<Product> {  
    return this.productsService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<Product> {  
    return this.productsService.remove(Number(id));
  }
}