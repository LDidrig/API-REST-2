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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const products_repository_1 = require("../repositories/products.repository");
const categories_repository_1 = require("../../categories/repositories/categories.repository");
let ProductsService = class ProductsService {
    productsRepository;
    categoriesRepository;
    constructor(productsRepository, categoriesRepository) {
        this.productsRepository = productsRepository;
        this.categoriesRepository = categoriesRepository;
    }
    async findAll(name, orderBy, order, page, limit) {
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
    async findOne(id) {
        const product = await this.productsRepository.findById(id);
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async create(input) {
        const category = await this.categoriesRepository.findById(input.categoryId);
        if (!category)
            throw new common_1.BadRequestException('Invalid Category Id');
        return await this.productsRepository.create(input);
    }
    async update(id, input) {
        const product = await this.productsRepository.update(id, input);
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async remove(id) {
        const product = await this.productsRepository.remove(id);
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async updateStock(id, stock) {
        const product = await this.productsRepository.updateStock(id, stock);
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        if (product.stock < 0)
            throw new common_1.BadRequestException('Stock insuficiente');
        return product;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(products_repository_1.PRODUCTS_REPOSITORY)),
    __param(1, (0, common_1.Inject)(categories_repository_1.CATEGORIES_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object])
], ProductsService);
//# sourceMappingURL=products.service.js.map