"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingCart = void 0;
class ShoppingCart {
    constructor() {
        this.items = new Map();
    }
    addToCart(product, quantity) {
        if (quantity <= 0)
            throw new Error("Quantity must be > 0");
        if (product.price < 0)
            throw new Error("Price must be >= 0");
        const existing = this.items.get(product.id);
        if (existing) {
            existing.quantity += quantity;
        }
        else {
            this.items.set(product.id, { ...product, quantity });
        }
    }
    removeFromCart(productId, quantity) {
        const item = this.items.get(productId);
        if (!item)
            return;
        if (quantity === undefined || item.quantity <= quantity) {
            this.items.delete(productId);
        }
        else {
            item.quantity -= quantity;
        }
    }
    getTotal() {
        let total = 0;
        for (const item of this.items.values()) {
            total += item.price * item.quantity;
        }
        return total;
    }
    sortByPrice(order) {
        return [...this.items.values()].sort((a, b) => order === "asc" ? a.price - b.price : b.price - a.price);
    }
    searchByName(query) {
        const lower = query.toLowerCase();
        return [...this.items.values()].filter((item) => item.name.toLowerCase().includes(lower));
    }
}
exports.ShoppingCart = ShoppingCart;
