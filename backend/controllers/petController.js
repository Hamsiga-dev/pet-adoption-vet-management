import Pet from "../models/Pet.js";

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

