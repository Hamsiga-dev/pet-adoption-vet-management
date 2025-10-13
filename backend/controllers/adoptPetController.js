import Pet from "../models/AdoptPet.js";
import User from "../models/User.js";
import mongoose from "mongoose";

// Create a new pet
export const createPet = async (req, res) => {
  const { petName, breed, age, sex, weight, image, blurb } = req.body;
  const ownerId = req.user._id; // Assuming the user is authenticated and the ID is available in req.user

  if (!petName || !breed || !age || !sex || !weight || !image || !blurb) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const newPet = new Pet({
      petName,
      breed,
      age,
      sex,
      weight,
      image,
      blurb,
      ownerId, // Set the ownerId when creating the pet
    });

    const savedPet = await newPet.save();
    res.status(201).json(savedPet); // Return the created pet
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Fetch all pets
export const getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find().populate("ownerId", "name email"); // Populate the ownerId field with owner details
    res.status(200).json(pets); // Return all pets with owner details
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Fetch a single pet by ID
export const getPetById = async (req, res) => {
  const { petId } = req.params;

  try {
    const pet = await Pet.findById(petId).populate("ownerId", "name email"); // Populate the ownerId field with owner details

    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    res.status(200).json(pet); // Return the pet details with owner data
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Fetch all pets of the current authenticated user
export const getMyPets = async (req, res) => {
  const { ownerId } = req.params; // Get the ownerId from the URL params

  try {
    // Validate ownerId to ensure it's provided
    if (!ownerId) {
      return res.status(400).json({ message: "Owner ID is required" });
    }

    // Find pets by ownerId (passed through URL) and populate owner details
    const myPets = await Pet.find({ ownerId }).populate("ownerId", "name email");

    if (!myPets || myPets.length === 0) {
      // Return an empty object instead of 404 when no pets are found
      return res.status(200).json([]);
    }

    res.status(200).json(myPets); // Return the pets of the current user
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};



const isObjectId = (id) => mongoose.Types.ObjectId.isValid(id);
const sameId = (a, b) => a?.toString() === b?.toString();

/**
 * UPDATE PET (supports optional ownerId change)
 * - Only current owner or admin can change ownerId
 */
export const updatePet = async (req, res) => {
  const { petId } = req.params;
  const { petName, breed, age, sex, weight, image, blurb, ownerId: nextOwnerId } = req.body;

  try {
    const pet = await Pet.findById(petId);
    if (!pet) return res.status(404).json({ message: "Pet not found" });

    // Auth guard
    if (!req.user?._id) return res.status(401).json({ message: "Unauthorized: user missing" });

    const isOwner = sameId(pet.ownerId, req.user._id);
    const isAdmin = req.user.role === "admin";

    // If caller tries to change ownerId, enforce permission + validate target owner
    if (typeof nextOwnerId !== "undefined" && !sameId(nextOwnerId, pet.ownerId)) {
      if (!(isOwner || isAdmin)) {
        return res.status(403).json({ message: "Only current owner or admin can transfer ownership" });
      }
      if (!isObjectId(nextOwnerId)) {
        return res.status(400).json({ message: "Invalid ownerId" });
      }
      const newOwner = await User.findById(nextOwnerId).select("_id");
      if (!newOwner) {
        return res.status(404).json({ message: "New owner not found" });
      }
      pet.ownerId = nextOwnerId; // ✅ transfer
    }

    // Update regular fields (only those provided)
    if (petName !== undefined) pet.petName = petName;
    if (breed !== undefined) pet.breed = breed;
    if (age !== undefined) pet.age = age;
    if (sex !== undefined) pet.sex = sex;
    if (weight !== undefined) pet.weight = weight;
    if (image !== undefined) pet.image = image;
    if (blurb !== undefined) pet.blurb = blurb;

    const updated = await pet.save();
    const populated = await updated.populate("ownerId", "name email");

    return res.status(200).json({ message: "Pet updated", pet: populated });
  } catch (err) {
    console.error("Error updating pet:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

/**
 * TRANSFER OWNERSHIP (recommended: explicit endpoint)
 * Body: { newOwnerId }
 * - Only current owner or admin can transfer
 */
export const transferOwnership = async (req, res) => {
  const { petId } = req.params;
  const { newOwnerId } = req.body;

  try {
    const pet = await Pet.findById(petId);
    if (!pet) return res.status(404).json({ message: "Pet not found" });

    if (!req.user?._id) return res.status(401).json({ message: "Unauthorized: user missing" });

    const isOwner = sameId(pet.ownerId, req.user._id);
    const isAdmin = req.user.role === "admin";
    if (!(isOwner || isAdmin)) {
      return res.status(403).json({ message: "Only current owner or admin can transfer ownership" });
    }

    if (!newOwnerId || !isObjectId(newOwnerId)) {
      return res.status(400).json({ message: "Invalid newOwnerId" });
    }

    const user = await User.findById(newOwnerId).select("_id");
    if (!user) return res.status(404).json({ message: "New owner not found" });

    pet.ownerId = newOwnerId;
    const saved = await pet.save();
    const populated = await saved.populate("ownerId", "name email");

    return res.status(200).json({ message: "Ownership transferred", pet: populated });
  } catch (err) {
    console.error("transferOwnership error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

/** Delete stays the same, but keep the same authorization rule */
export const deletePet = async (req, res) => {
  const { petId } = req.params;

  try {
    const pet = await Pet.findById(petId);
    if (!pet) return res.status(404).json({ message: "Pet not found" });

    if (!req.user?._id) return res.status(401).json({ message: "Unauthorized: user missing" });

    const isOwner = sameId(pet.ownerId, req.user._id);
    const isAdmin = req.user.role === "admin";
    if (!(isOwner || isAdmin)) {
      return res.status(403).json({ message: "Unauthorized to delete this pet" });
    }

    await Pet.findByIdAndDelete(petId);
    return res.status(200).json({ message: "Pet deleted successfully" });
  } catch (err) {
    console.error("Error deleting pet:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};
