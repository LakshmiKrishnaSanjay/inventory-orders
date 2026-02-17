import express from "express";
import { loginUser, logoutUser, registerUser } from "../controllers/authController.js"; // <-- add .js
import isAuth from "../middleware/isAuth.js"; // <-- add .js and check folder name

const authRoutes = express.Router();

authRoutes.post("/signup", registerUser);
authRoutes.post("/login", loginUser);
authRoutes.post("/logout", isAuth, logoutUser);

export default authRoutes;
