import mongoose from 'mongoose';

// Create a schema for the Vet Medical Report
const vetMedicalReportSchema = mongoose.Schema(
  {
    visitDate: { type: Date, required: true },
    visitType: { type: String, required: true, enum: ['General Checkup', 'Vaccination', 'Illness', 'Injury', 'Surgery', 'Follow-up'] },
    
    // Reference to Pet model
    pet: { type: mongoose.Schema.Types.ObjectId, ref: 'VetPet', required: true },
    
    // Reference to User (Vet Doctor) model
    vetDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    diagnosis: {
      primary: { type: String, required: true },
      secondary: [String],
    },
    
    notes: { type: String, required: true },
    
    prescriptions: [
      {
        drug: { type: String, required: true },
        dose: { type: String, required: true },
        frequency: { type: String, required: true },
        duration: { type: String, required: true },
      },
    ],
    
    labs: [
      {
        name: { type: String, required: true },
        value: { type: String, required: true },
        range: { type: String, required: true },
      },
    ],
    
    vitals: {
      weight: { type: String, required: true },
      temperature: { type: String, required: true },
      heartRate: { type: String, required: true },
      respRate: { type: String, required: true },
      bcs: { type: String, required: true },
    },

    followUp: {
      date: { type: Date, required: true },
      notes: { type: String, required: true },
    },
  },
  { timestamps: true }
);

// Create a model from the schema
const VetMedicalReport = mongoose.model('VetMedicalReport', vetMedicalReportSchema);

export default VetMedicalReport;
