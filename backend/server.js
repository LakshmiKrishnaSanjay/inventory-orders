import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./database/db.js";
import errorHandler from "./middleware/errorHandler.js";
import router from "./routes/Index.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", router);

// Default route
app.get("/", (req, res) => {
  res.send("Backend is running and connected to DB!");
});

// Error handling middleware (after routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
