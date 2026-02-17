import express from "express";
import auth from "../middleware/isAuth.js";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const productRoutes = express.Router();

// Admin only
productRoutes.post("/", auth(["admin"]), createProduct);
productRoutes.put("/:id", auth(["admin"]), updateProduct);
productRoutes.delete("/:id", auth(["admin"]), deleteProduct);

// All roles can view
productRoutes.get("/", auth(["admin","staff","viewer"]), getProducts);
productRoutes.get("/:id", auth(["admin","staff","viewer"]), getProductById);

export default productRoutes;
