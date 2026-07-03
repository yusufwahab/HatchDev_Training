"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ShoppingCart_1 = require("./ShoppingCart");
const cart = new ShoppingCart_1.ShoppingCart();
const apple = { id: "1", name: "Apple", price: 1.5 };
const banana = { id: "2", name: "Banana", price: 0.75 };
const cherry = { id: "3", name: "Cherry", price: 3.0 };
cart.addToCart(apple, 3);
cart.addToCart(banana, 5);
cart.addToCart(cherry, 2);
cart.addToCart(apple, 2); // duplicate → quantity becomes 5
console.log("Total:", cart.getTotal()); // 5*1.5 + 5*0.75 + 2*3 = 7.5+3.75+6 = 17.25
cart.removeFromCart("2", 2); // banana: 5 → 3
console.log("After partial remove, total:", cart.getTotal()); // 7.5+2.25+6 = 15.75
cart.removeFromCart("3"); // remove cherry entirely
console.log("After full remove, total:", cart.getTotal()); // 7.5+2.25 = 9.75
console.log("Sort asc:", cart.sortByPrice("asc").map((i) => `${i.name}:$${i.price}`));
console.log("Sort desc:", cart.sortByPrice("desc").map((i) => `${i.name}:$${i.price}`));
console.log('Search "an":', cart.searchByName("an").map((i) => i.name)); // Banana
console.log('Search "xyz":', cart.searchByName("xyz")); // []
