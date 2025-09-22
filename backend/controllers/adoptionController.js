import AdoptionRequest from "../models/AdoptionRequest.js";

// Create Adoption Request
export const createAdoptionRequest = async (req, res) => {
  const {
    pet,
    reasonForAdoption,
    carePlan,
    adopterPhone,
    adopterAddress,
    adoptionAgreement,
    adopterExperience,
    howWillCare,
    adoptionNotes,
  } = req.body;

  // Validate required fields
  if (!pet || !reasonForAdoption || !carePlan || !adopterPhone || !adopterAddress || !adoptionAgreement) {
    return res.status(400).json({ message: "All required fields must be filled" });
  }

  // Optional: Add additional validation for phone number or address if needed

  const request = new AdoptionRequest({
    adopter: req.user._id, // Getting user from the token
    pet,
    reasonForAdoption,
    carePlan,
    adopterPhone,
    adopterAddress,
    adoptionAgreement,
    adopterExperience,
    howWillCare,
    adoptionNotes,
  });

  try {
    const createdRequest = await request.save();
    res.status(201).json(createdRequest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get User's Adoption Requests
export const getUserAdoptionRequests = async (req, res) => {
  try {
    
    // Fetch adoption requests for the logged-in user and populate adopter and pet details
    const adoptionRequests = await AdoptionRequest.find({ adopter: req.user._id })
      .populate("adopter", "name email avatar")
      .populate("pet", "petName breed age sex weight blurb image")
      .sort({ createdAt: -1 });

    if (!adoptionRequests || adoptionRequests.length === 0) {
      return res.status(404).json({ message: "No adoption requests found" });
    }

    // Send the adoption requests with populated data
    res.status(200).json(adoptionRequests);
  } catch (error) {
    console.error("Error fetching adoption requests:", error); // Log the error for debugging
    res.status(500).json({ message: "Server Error" });
  }
};


export const updateAdoptionRequest = async (req, res) => {
  const { requestId } = req.params; // Getting request ID from URL parameters
  const {
    pet,
    reasonForAdoption,
    carePlan,
    adopterPhone,
    adopterAddress,
    adoptionAgreement,
    adopterExperience,
    howWillCare,
    adoptionNotes,
  } = req.body;

  // Find the adoption request by ID
  const request = await AdoptionRequest.findById(requestId);

  if (!request) {
    return res.status(404).json({ message: "Adoption request not found" });
  }

  // Make sure the logged-in user is the adopter of the request
  if (request.adopter.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You are not authorized to edit this request" });
  }

  // Update the fields that were passed in the request body
  request.pet = pet || request.pet;
  request.reasonForAdoption = reasonForAdoption || request.reasonForAdoption;
  request.carePlan = carePlan || request.carePlan;
  request.adopterPhone = adopterPhone || request.adopterPhone;
  request.adopterAddress = adopterAddress || request.adopterAddress;
  request.adoptionAgreement = adoptionAgreement || request.adoptionAgreement;
  request.adopterExperience = adopterExperience || request.adopterExperience;
  request.howWillCare = howWillCare || request.howWillCare;
  request.adoptionNotes = adoptionNotes || request.adoptionNotes;

  try {
    // Save the updated request
    const updatedRequest = await request.save();
    res.status(200).json(updatedRequest); // Return the updated request
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


export const deleteAdoptionRequest = async (req, res) => {
  const { requestId } = req.params; // Get the adoption request ID from the URL parameters

  try {
    // Find and delete the adoption request in one step
    const request = await AdoptionRequest.findByIdAndDelete(requestId);

    if (!request) {
      return res.status(404).json({ message: "Adoption request not found" });
    }

    // Ensure the logged-in user is the adopter of the request
    if (request.adopter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to delete this request" });
    }

    res.status(200).json({ message: "Adoption request deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// Get Adoption Request by ID
export const getAdoptionRequestById = async (req, res) => {
  const { requestId } = req.params; // Getting request ID from URL parameters

  try {
    // Fetch the adoption request by ID and populate the adopter and pet details
    const adoptionRequest = await AdoptionRequest.findById(requestId)
      .populate("adopter", "name email avatar")
      .populate("pet", "petName breed age sex weight blurb image");

    if (!adoptionRequest) {
      return res.status(404).json({ message: "Adoption request not found" });
    }

    // Send the adoption request data
    res.status(200).json(adoptionRequest);
  } catch (error) {
    console.error("Error fetching adoption request by ID:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


