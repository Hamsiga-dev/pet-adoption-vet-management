// routes/petRoutes.js
import express from "express";
import { createPet, deletePet, getAllPets, getMyPets, getPetById, transferOwnership, updatePet } from "../controllers/adoptPetController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Route to create a pet
router.post("/create", protect, createPet);

// Route to get all pets
router.get("/", getAllPets);
router.get("/:petId", getPetById)
router.get("/mypets/:ownerId", getMyPets)

// Edit fields (incl. optional ownerId transfer if caller is owner/admin)
router.put("/:petId", protect, updatePet);

// Explicit ownership transfer endpoint
router.patch("/:petId/transfer", protect, transferOwnership);

router.delete("/:petId", protect, deletePet);


export default router;
