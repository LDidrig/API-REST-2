import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesController } from './controllers/categories.controller';
import { CategoriesService } from './services/categories.service';
import { ProductsModule } from '../products/products.module';
import { CATEGORIES_REPOSITORY } from './repositories/categories.repository';
import { TypeOrmCategoriesRepository } from './repositories/typeorm-categories.repository';
import { CategoryEntity } from './category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CategoryEntity]),
    forwardRef(() => ProductsModule),
  ],
  controllers: [CategoriesController],
  providers: [
    CategoriesService,
    {
      provide: CATEGORIES_REPOSITORY,
      useClass: TypeOrmCategoriesRepository,
    },
  ],
  exports: [CATEGORIES_REPOSITORY],
})
export class CategoriesModule {}