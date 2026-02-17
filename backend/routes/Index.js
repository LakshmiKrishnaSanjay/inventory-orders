import express from "express";
import authRoutes from "./authRoutes.js"; // <-- add .js extension
const router = express.Router();

// Auth routes
router.use("/auth", authRoutes);

// Other routes (optional)
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);

export default router;
