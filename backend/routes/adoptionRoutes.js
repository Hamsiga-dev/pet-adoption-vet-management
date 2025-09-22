// routes/adoptionRoutes.js
import express from "express";
import { createAdoptionRequest, getUserAdoptionRequests, updateAdoptionRequest,deleteAdoptionRequest, getAdoptionRequestById } from "../controllers/adoptionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createAdoptionRequest);
router.get("/myRequests", protect, getUserAdoptionRequests);
router.put("/:requestId", protect, updateAdoptionRequest);
router.delete("/:requestId", protect, deleteAdoptionRequest);
router.get("/:requestId", getAdoptionRequestById);

export default router;
