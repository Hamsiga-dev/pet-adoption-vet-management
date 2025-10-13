// models/AdoptionRequest.js
import mongoose from "mongoose";

const adoptionSchema = mongoose.Schema(
  {
    adopter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    pet: { type: mongoose.Schema.Types.ObjectId, ref: "AdoptPet", required: true },
    reasonForAdoption: { type: String, required: true },
    carePlan: { type: String, required: true },
    adopterPhone: { type: String, required: true },
    adopterAddress: { type: String, required: true },
    adoptionAgreement: { type: Boolean, required: true },
    adopterExperience: String,
    howWillCare: String,
    adoptionNotes: String,
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("AdoptionRequest", adoptionSchema);
