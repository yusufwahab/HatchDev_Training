import assert from "assert";
import { ShoppingCart } from "./ShoppingCart";

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (e: any) {
    console.error(`  ✗ ${name}\n    ${e.message}`);
    failed++;
  }
}

function makeCart() {
  return new ShoppingCart();
}

// --- addToCart ---
console.log("\naddToCart");

test("adds a new item", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 2);
  assert.strictEqual(cart.getTotal(), 3);
});

test("increments quantity for duplicate product", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 2);
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 3);
  assert.strictEqual(cart.getTotal(), 7.5);
});

test("throws on quantity <= 0", () => {
  const cart = makeCart();
  assert.throws(() => cart.addToCart({ id: "1", name: "A", price: 1 }, 0));
});

test("throws on negative price", () => {
  const cart = makeCart();
  assert.throws(() => cart.addToCart({ id: "1", name: "A", price: -1 }, 1));
});

// --- removeFromCart ---
console.log("\nremoveFromCart");

test("removes item entirely when no quantity given", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 3);
  cart.removeFromCart("1");
  assert.strictEqual(cart.getTotal(), 0);
});

test("decrements quantity when partial quantity given", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 5);
  cart.removeFromCart("1", 2);
  assert.strictEqual(cart.getTotal(), 4.5);
});

test("removes item when quantity removed >= existing quantity", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 2);
  cart.removeFromCart("1", 10);
  assert.strictEqual(cart.getTotal(), 0);
});

test("no-op when removing non-existent item", () => {
  const cart = makeCart();
  assert.doesNotThrow(() => cart.removeFromCart("ghost"));
});

// --- getTotal ---
console.log("\ngetTotal");

test("returns 0 for empty cart", () => {
  assert.strictEqual(makeCart().getTotal(), 0);
});

test("calculates total across multiple items", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 2);
  cart.addToCart({ id: "2", name: "Banana", price: 0.75 }, 4);
  assert.strictEqual(cart.getTotal(), 6);
});

// --- sortByPrice ---
console.log("\nsortByPrice");

test("sorts ascending", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Cherry", price: 3 }, 1);
  cart.addToCart({ id: "2", name: "Banana", price: 0.75 }, 1);
  cart.addToCart({ id: "3", name: "Apple", price: 1.5 }, 1);
  const sorted = cart.sortByPrice("asc").map((i) => i.price);
  assert.deepStrictEqual(sorted, [0.75, 1.5, 3]);
});

test("sorts descending", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Cherry", price: 3 }, 1);
  cart.addToCart({ id: "2", name: "Banana", price: 0.75 }, 1);
  cart.addToCart({ id: "3", name: "Apple", price: 1.5 }, 1);
  const sorted = cart.sortByPrice("desc").map((i) => i.price);
  assert.deepStrictEqual(sorted, [3, 1.5, 0.75]);
});

test("does not mutate internal cart state", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Cherry", price: 3 }, 1);
  cart.addToCart({ id: "2", name: "Apple", price: 1.5 }, 1);
  cart.sortByPrice("asc");
  const totalBefore = cart.getTotal();
  cart.sortByPrice("desc");
  assert.strictEqual(cart.getTotal(), totalBefore);
});

// --- searchByName ---
console.log("\nsearchByName");

test("returns partial case-insensitive match", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 1);
  cart.addToCart({ id: "2", name: "Pineapple", price: 2 }, 1);
  const results = cart.searchByName("apple").map((i) => i.id);
  assert.deepStrictEqual(results.sort(), ["1", "2"]);
});

test("returns empty array for no match", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Apple", price: 1.5 }, 1);
  assert.deepStrictEqual(cart.searchByName("xyz"), []);
});

test("is case-insensitive", () => {
  const cart = makeCart();
  cart.addToCart({ id: "1", name: "Banana", price: 0.75 }, 1);
  assert.strictEqual(cart.searchByName("BAN").length, 1);
});

// --- Summary ---
console.log(`\n${passed + failed} tests: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
