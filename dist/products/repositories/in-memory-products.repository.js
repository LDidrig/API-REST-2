"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryProductsRepository = void 0;
class InMemoryProductsRepository {
    products = [];
    nextId = 1;
    async findAll(name, orderBy, order = "asc", page, limit) {
        let products = [...this.products];
        if (name) {
            products = products.filter(product => product.name
                .toLowerCase()
                .includes(name.toLowerCase()));
        }
        if (orderBy) {
            products.sort((a, b) => {
                if (orderBy === 'name') {
                    const comparison = a.name.localeCompare(b.name);
                    return order === 'asc'
                        ? comparison
                        : -comparison;
                }
                if (orderBy === 'price') {
                    const comparison = a.price - b.price;
                    return order === 'asc'
                        ? comparison
                        : -comparison;
                }
                return 0;
            });
        }
        page = Math.max(page ?? 1, 1);
        limit = Math.min(limit ?? 10, 50);
        const start = (page - 1) * limit;
        const end = start + limit;
        return products.slice(start, end);
    }
    async findById(id) {
        return this.products.find((p) => p.id === id);
    }
    async create(input) {
        const product = {
            id: this.nextId++,
            name: input.name,
            price: input.price,
            stock: input.stock,
            categoryId: input.categoryId
        };
        this.products.push(product);
        return product;
    }
    async update(id, input) {
        const product = await this.findById(id);
        if (!product)
            return undefined;
        if (input.name !== undefined)
            product.name = input.name;
        if (input.price !== undefined)
            product.price = input.price;
        if (input.stock !== undefined)
            product.stock = input.stock;
        return product;
    }
    async remove(id) {
        const product = this.findById(id);
        if (!product)
            return undefined;
        this.products = this.products.filter((p) => p.id !== id);
        return product;
    }
    async updateStock(id, stock) {
        const product = await this.findById(id);
        if (!product)
            return undefined;
        product.stock = product.stock - stock;
        return product;
    }
}
exports.InMemoryProductsRepository = InMemoryProductsRepository;
//# sourceMappingURL=in-memory-products.repository.js.map