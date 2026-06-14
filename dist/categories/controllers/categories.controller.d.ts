import { CategoriesService } from '../services/categories.service';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(page?: string, limit?: string): Promise<import("../../common/pagination.types").PaginatedResult<import("../categories.types").Category>>;
    findById(id: number): Promise<import("../categories.types").Category>;
    create(body: {
        name: string;
    }): Promise<import("../categories.types").Category>;
    remove(id: number): Promise<import("../categories.types").Category>;
    findProducts(id: number): Promise<import("../../products/product.types").Product[]>;
}
