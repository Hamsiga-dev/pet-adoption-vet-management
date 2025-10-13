import AdoptionRequest from "../models/AdoptionRequest.js";


import mongoose from "mongoose";
// import mongoose from "mongoose";
// import Pet from "../models/AdoptPet.js";

// const isObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// export const createAdoptionRequest = async (req, res) => {
//   try {
//     const {
//       pet, // pet id
//       reasonForAdoption,
//       carePlan,
//       adopterPhone,
//       adopterAddress,
//       adoptionAgreement,
//       adopterExperience,
//       howWillCare,
//       adoptionNotes,
//     } = req.body;

//     if (!req.user?._id) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     // basic required fields
//     if (
//       !pet ||
//       !reasonForAdoption ||
//       !carePlan ||
//       !adopterPhone ||
//       !adopterAddress ||
//       adoptionAgreement === undefined
//     ) {
//       return res.status(400).json({ message: "All required fields must be filled" });
//     }

//     if (!isObjectId(pet)) {
//       return res.status(400).json({ message: "Invalid pet id" });
//     }

//     // pet must exist
//     const petDoc = await Pet.findById(pet).select("_id ownerId");
//     if (!petDoc) {
//       return res.status(404).json({ message: "Pet not found" });
//     }

//     // ❌ owner cannot request to adopt their own pet
//     if (petDoc.ownerId?.toString() === req.user._id.toString()) {
//       return res.status(403).json({ message: "You cannot create an adoption request for your own pet" });
//     }

//     // ❌ no duplicate requests by the same adopter for the same pet (any status)
//     const dup = await AdoptionRequest.findOne({
//       adopter: req.user._id,
//       pet,
//     }).select("_id status createdAt");
//     if (dup) {
//       return res.status(409).json({
//         message: "You already have an adoption request for this pet",
//       });
//     }

//     // create request
//     const request = new AdoptionRequest({
//       adopter: req.user._id,
//       pet,
//       reasonForAdoption,
//       carePlan,
//       adopterPhone,
//       adopterAddress,
//       adoptionAgreement: Boolean(adoptionAgreement),
//       adopterExperience,
//       howWillCare,
//       adoptionNotes,
//       // status should default to "Pending" in your schema
//     });

//     const created = await request.save();

//     // (optional) populate for immediate UI use
//     const populated = await created
//       .populate("adopter", "name email avatar")
//       .populate("pet", "petName breed age sex weight blurb image");

//     return res.status(201).json(populated);
//   } catch (error) {
//     // Handle unique index duplicate just in case (see schema note below)
//     if (error?.code === 11000) {
//       return res.status(409).json({ message: "You already have an adoption request for this pet" });
//     }
//     console.error("createAdoptionRequest error:", error);
//     return res.status(500).json({ message: "Server Error" });
//   }
// };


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

// Get Adoption Requests by Pet ID
export const getAdoptionRequestsByPetId = async (req, res) => {
  const { petId } = req.params;

  try {
    // Fetch all adoption requests for a specific pet
    const adoptionRequests = await AdoptionRequest.find({ pet: petId })
      .populate("adopter", "name email avatar phone")
      .populate("pet", "petName breed age sex weight blurb image ")
      .sort({ createdAt: -1 }); // Sort by newest first

    if (!adoptionRequests || adoptionRequests.length === 0) {
      return res.status(404).json({
        message: "No adoption requests found for this pet",
        requests: [] // Return empty array for consistency
      });
    }

    res.status(200).json({
      message: "Adoption requests retrieved successfully",
      count: adoptionRequests.length,
      requests: adoptionRequests
    });
  } catch (error) {
    console.error("Error fetching adoption requests by pet ID:", error);

    // Handle invalid petId format (CastError)
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: "Invalid pet ID format",
        requests: []
      });
    }

    res.status(500).json({
      message: "Server error while fetching adoption requests",
      error: error.message
    });
  }
};







const oid = (x) => (x?._id || x?.id || x);

/**
 * PATCH /api/adoptions/:requestId/status
 * Body: { status: "Approved" | "Rejected" }
 * Auth: shelter_staff, admin, or the pet's current owner
 * Constraint: only requests with status === "Pending" can be changed
 */
export const setAdoptionRequestStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;

    // --- Basic validation ---
    if (!mongoose.Types.ObjectId.isValid(requestId)) {
      return res.status(400).json({ message: "Invalid request id" });
    }
    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be 'Approved' or 'Rejected'" });
    }
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // --- Load request ---
    const request = await AdoptionRequest.findById(requestId)
      .populate("pet", "_id ownerId")
      .populate("adopter", "_id name email");

    if (!request) {
      return res.status(404).json({ message: "Adoption request not found" });
    }

    // --- Only Pending can change ---
    const current = request.status || "Pending";
    if (current !== "Pending") {
      return res.status(409).json({ message: "Only pending requests can be updated" });
    }

    // --- Authorization: shelter_staff OR admin OR pet owner ---
    const userId = oid(req.user)?.toString?.();
    const role = req.user?.role;
    const isShelter = role === "shelter_staff";
    const isAdmin = role === "admin";
    const isPetOwner =
      request?.pet?.ownerId?.toString && request.pet.ownerId.toString() === userId;

    if (!(isShelter || isAdmin || isPetOwner)) {
      return res.status(403).json({ message: "Not authorized to update this request" });
    }

    // --- If approving but pet is missing, block ---
    if (status === "Approved" && !request.pet) {
      return res.status(409).json({ message: "Pet no longer exists. Cannot approve." });
    }

    // --- Apply status ---
    request.status = status;
    let saved;
    try {
      saved = await request.save();
    } catch (e) {
      // Schema validation issues (e.g., status enum mismatch) → 400
      if (e?.name === "ValidationError") {
        return res.status(400).json({ message: e.message });
      }
      throw e; // will be caught by outer catch (500)
    }

    // OPTIONAL: auto-transfer ownership on approval (uncomment if desired)
    /*
    if (status === "Approved" && request.pet?._id) {
      const pet = await Pet.findById(request.pet._id).select("_id ownerId");
      if (pet) {
        pet.ownerId = request.adopter._id;
        await pet.save();
      }
    }
    */



    // EITHER do a single populate call with an array:
    const populated = await saved.populate([
      { path: "adopter", select: "name email avatar" },
      { path: "pet", select: "petName breed age sex weight blurb image ownerId" },
    ]);

    return res.status(200).json({ message: "Status updated", request: populated });


  } catch (err) {
    // Super-verbose logging so you see the real cause in the console
    console.error("setAdoptionRequestStatus error:", {
      name: err?.name,
      message: err?.message,
      code: err?.code,
      stack: err?.stack,
    });
    return res.status(500).json({ message: "Server Error" });
  }
};


