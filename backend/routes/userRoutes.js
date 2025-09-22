// routes/userRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getCurrentUser } from "../controllers/userController.js";

const router = express.Router();

// Route to get current user details
router.get("/profile", protect, getCurrentUser);

export default router;
