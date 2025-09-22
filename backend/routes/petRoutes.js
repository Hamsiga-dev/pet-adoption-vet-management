// routes/petRoutes.js
import express from "express";
import { createPet, getAllPets, getMyPets, getPetById } from "../controllers/petController.js";

const router = express.Router();

// Route to create a pet
router.post("/create", createPet);

// Route to get all pets
router.get("/", getAllPets);
router.get("/:petId", getPetById)
router.get("/mypets/:ownerId", getMyPets)


export default router;
