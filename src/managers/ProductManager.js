import path from "path";
import crypto from "crypto";
import { readJson, writeJson } from "../utils/file.js";

export default class ProductManager {
  constructor(filePath) {
    this.path = filePath || path.resolve("data/products.json");
  }

  async getProducts() {
    return await readJson(this.path);
  }

  async getProductById(id) {
    const products = await this.getProducts();
    return products.find(p => String(p.id) === String(id)) || null;
  }

  async addProduct(payload) {
    const required = ["title", "description", "code", "price", "status", "stock", "category", "thumbnails"];
    for (const key of required) {
      if (payload[key] === undefined) throw new Error(`Falta el campo: ${key}`);
    }
    if (!Array.isArray(payload.thumbnails)) throw new Error("thumbnails debe ser un array de strings");

    const products = await this.getProducts();

    // opcional: validar code único
    if (products.some(p => p.code === payload.code)) {
      throw new Error("code ya existe, debe ser único");
    }

    const newProduct = {
      id: crypto.randomUUID(), // String autogenerado, no se repite
      title: String(payload.title),
      description: String(payload.description),
      code: String(payload.code),
      price: Number(payload.price),
      status: Boolean(payload.status),
      stock: Number(payload.stock),
      category: String(payload.category),
      thumbnails: payload.thumbnails.map(String)
    };

    products.push(newProduct);
    await writeJson(this.path, products);
    return newProduct;
  }

  async updateProduct(id, updates) {
    const products = await this.getProducts();
    const index = products.findIndex(p => String(p.id) === String(id));
    if (index === -1) return null;

    // No permitir modificar id
    const { id: _ignored, ...rest } = updates;

    const updated = { ...products[index], ...rest, id: products[index].id };
    products[index] = updated;

    await writeJson(this.path, products);
    return updated;
  }

  async deleteProduct(id) {
    const products = await this.getProducts();
    const index = products.findIndex(p => String(p.id) === String(id));
    if (index === -1) return false;

    products.splice(index, 1);
    await writeJson(this.path, products);
    return true;
  }
}
