import { Router } from "express";
import CartManager from "../managers/CartManager.js";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const cartManager = new CartManager();
const productManager = new ProductManager();

// POST / (crear carrito)
router.post("/", async (req, res) => {
  try {
    const cart = await cartManager.createCart();
    res.status(201).json({ status: "success", payload: cart });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// GET /:cid (listar productos del carrito)
router.get("/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const products = await cartManager.getCartProducts(cid);
    if (!products) return res.status(404).json({ status: "error", error: "Cart not found" });
    res.json({ status: "success", payload: products });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// POST /:cid/product/:pid (agregar producto al carrito)
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const result = await cartManager.addProductToCart(cid, pid, productManager);

    if (result?.error === "PRODUCT_NOT_FOUND")
      return res.status(404).json({ status: "error", error: "Product not found" });

    if (result?.error === "CART_NOT_FOUND")
      return res.status(404).json({ status: "error", error: "Cart not found" });

    res.json({ status: "success", payload: result });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

export default router;
