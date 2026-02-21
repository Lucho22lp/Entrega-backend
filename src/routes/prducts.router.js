import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager();

// GET /
router.get("/", async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json({ status: "success", payload: products });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// GET /:pid
router.get("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.getProductById(pid);
    if (!product) return res.status(404).json({ status: "error", error: "Product not found" });
    res.json({ status: "success", payload: product });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// POST /
router.post("/", async (req, res) => {
  try {
    const created = await productManager.addProduct(req.body);
    res.status(201).json({ status: "success", payload: created });
  } catch (err) {
    res.status(400).json({ status: "error", error: err.message });
  }
});

// PUT /:pid
router.put("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const updated = await productManager.updateProduct(pid, req.body);
    if (!updated) return res.status(404).json({ status: "error", error: "Product not found" });
    res.json({ status: "success", payload: updated });
  } catch (err) {
    res.status(400).json({ status: "error", error: err.message });
  }
});

// DELETE /:pid
router.delete("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const ok = await productManager.deleteProduct(pid);
    if (!ok) return res.status(404).json({ status: "error", error: "Product not found" });
    res.json({ status: "success", payload: true });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

export default router;
export { productManager }; // opcional si querés reutilizar instancia
