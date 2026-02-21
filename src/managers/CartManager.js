import path from "path";
import crypto from "crypto";
import { readJson, writeJson } from "../utils/file.js";

export default class CartManager {
  constructor(filePath) {
    this.path = filePath || path.resolve("data/carts.json");
  }

  async getCarts() {
    return await readJson(this.path);
  }

  async getCartById(id) {
    const carts = await this.getCarts();
    return carts.find(c => String(c.id) === String(id)) || null;
  }

  async createCart() {
    const carts = await this.getCarts();
    const newCart = {
      id: crypto.randomUUID(),
      products: []
    };
    carts.push(newCart);
    await writeJson(this.path, carts);
    return newCart;
  }

  async getCartProducts(cid) {
    const cart = await this.getCartById(cid);
    return cart ? cart.products : null;
  }

  async addProductToCart(cid, pid, productManager) {
    // validar que el producto exista
    const product = await productManager.getProductById(pid);
    if (!product) return { error: "PRODUCT_NOT_FOUND" };

    const carts = await this.getCarts();
    const cartIndex = carts.findIndex(c => String(c.id) === String(cid));
    if (cartIndex === -1) return { error: "CART_NOT_FOUND" };

    const cart = carts[cartIndex];

    const existingIndex = cart.products.findIndex(p => String(p.product) === String(pid));

    if (existingIndex === -1) {
      cart.products.push({ product: String(pid), quantity: 1 });
    } else {
      cart.products[existingIndex].quantity += 1;
    }

    carts[cartIndex] = cart;
    await writeJson(this.path, carts);
    return cart;
  }
}
