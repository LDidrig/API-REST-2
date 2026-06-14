"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const categories_repository_1 = require("../repositories/categories.repository");
const products_repository_1 = require("../../products/repositories/products.repository");
let CategoriesService = class CategoriesService {
    categoriesRepository;
    productsRepository;
    constructor(categoriesRepository, productsRepository) {
        this.categoriesRepository = categoriesRepository;
        this.productsRepository = productsRepository;
    }
    async findAll(page, limit) {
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
    async findById(id) {
        const category = await this.categoriesRepository.findById(id);
        if (!category)
            throw new common_1.NotFoundException();
        return category;
    }
    async create(input) {
        return await this.categoriesRepository.create(input);
    }
    async remove(id) {
        const products = await this.productsRepository.findAll();
        const hasProducts = products.some(p => p.categoryId === id);
        if (hasProducts)
            throw new common_1.ConflictException('Category has products');
        const category = await this.categoriesRepository.remove(id);
        if (!category)
            throw new common_1.NotFoundException();
        return category;
    }
    async findProducts(id) {
        const products = await this.productsRepository.findAll();
        return products.filter(p => p.categoryId == id);
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(categories_repository_1.CATEGORIES_REPOSITORY)),
    __param(1, (0, common_1.Inject)(products_repository_1.PRODUCTS_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map