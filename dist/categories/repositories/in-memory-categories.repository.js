"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryCategoriesRepository = void 0;
const common_1 = require("@nestjs/common");
let InMemoryCategoriesRepository = class InMemoryCategoriesRepository {
    categories = [];
    nextId = 1;
    async findAll(page, limit) {
        page = Math.max(page ?? 1, 1);
        limit = Math.min(limit ?? 10, 50);
        const start = (page - 1) * limit;
        const end = start + limit;
        return this.categories.slice(start, end);
    }
    async findById(id) {
        return this.categories.find(c => c.id === id);
    }
    async create(input) {
        const category = {
            id: this.nextId++,
            ...input,
        };
        this.categories.push(category);
        return category;
    }
    async remove(id) {
        const index = this.categories.findIndex(c => c.id === id);
        if (index < 0) {
            return undefined;
        }
        return this.categories.splice(index, 1)[0];
    }
};
exports.InMemoryCategoriesRepository = InMemoryCategoriesRepository;
exports.InMemoryCategoriesRepository = InMemoryCategoriesRepository = __decorate([
    (0, common_1.Injectable)()
], InMemoryCategoriesRepository);
//# sourceMappingURL=in-memory-categories.repository.js.map