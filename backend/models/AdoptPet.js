import mongoose from "mongoose";

const petSchema = mongoose.Schema(
  {
    petName: { type: String, required: true },
    breed: { type: String, required: true },
    age: { type: String, required: true },
    sex: { type: String, required: true },
    weight: { type: String, required: true },
    image: { type: String, required: true },
    blurb: { type: String, required: true },
    ownerId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User",  // Referencing the User model (replace with your actual model name if different)
      required: true 
    },
  },
  { timestamps: true }
);

export default mongoose.model("AdoptPet", petSchema);
