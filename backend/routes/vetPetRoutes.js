// routes/petRoutes.js
import express from "express";
import { createPet, deletePet, getAllPets, getMyPets, getPetById,  updatePet } from "../controllers/vetPetController.js";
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


router.delete("/:petId", protect, deletePet);


export default router;
