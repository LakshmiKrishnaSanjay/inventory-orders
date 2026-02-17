import express from "express";
import authRoutes from "./authRoutes.js"; // <-- add .js extension
import productRoutes from "./productRoutes.js";
const router = express.Router();


// Auth routes
router.use("/auth", authRoutes);
router.use("/products",productRoutes);

// Other routes (optional)
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);

export default router;
