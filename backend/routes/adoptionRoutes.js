// routes/adoptionRoutes.js
import express from "express";
import { createAdoptionRequest, getUserAdoptionRequests, updateAdoptionRequest,deleteAdoptionRequest, getAdoptionRequestById, getAdoptionRequestsByPetId, setAdoptionRequestStatus } from "../controllers/adoptionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createAdoptionRequest);
router.get("/myRequests", protect, getUserAdoptionRequests);
router.put("/:requestId", protect, updateAdoptionRequest);
router.delete("/:requestId", protect, deleteAdoptionRequest);
router.get("/:requestId", getAdoptionRequestById);

router.get('/pet/:petId', protect, getAdoptionRequestsByPetId);

router.patch("/:requestId/status", protect, setAdoptionRequestStatus);

export default router;
