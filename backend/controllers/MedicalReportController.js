import VetMedicalReport from '../models/VetMedicalReport.js';
import Pet from '../models/Pet.js';
import User from '../models/User.js';

// Create a new medical report
export const createMedicalReport = async (req, res) => {
  const {
    visitDate,
    visitType,
    petId,
    vetDoctorId,
    diagnosis,
    notes,
    prescriptions,
    labs,
    vitals,
    followUp,
  } = req.body;

  try {
    // Check if pet and vetDoctor exist
    const pet = await Pet.findById(petId);
    const vetDoctor = await User.findById(vetDoctorId);

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }

    if (!vetDoctor) {
      return res.status(404).json({ message: 'Vet Doctor not found' });
    }

    // Create new medical report
    const newReport = new VetMedicalReport({
      visitDate,
      visitType,
      pet: petId,
      vetDoctor: vetDoctorId,
      diagnosis,
      notes,
      prescriptions,
      labs,
      vitals,
      followUp,
    });

    // Save the medical report to the database
    const savedReport = await newReport.save();

    res.status(201).json(savedReport);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update an existing medical report
export const updateMedicalReport = async (req, res) => {
  const { reportId } = req.params;
  const {
    visitDate,
    visitType,
    diagnosis,
    notes,
    prescriptions,
    labs,
    vitals,
    followUp,
  } = req.body;

  try {
    // Find the medical report by ID
    const report = await VetMedicalReport.findById(reportId);

    if (!report) {
      return res.status(404).json({ message: 'Medical report not found' });
    }

    // Update the medical report with the new data
    report.visitDate = visitDate || report.visitDate;
    report.visitType = visitType || report.visitType;
    report.diagnosis = diagnosis || report.diagnosis;
    report.notes = notes || report.notes;
    report.prescriptions = prescriptions || report.prescriptions;
    report.labs = labs || report.labs;
    report.vitals = vitals || report.vitals;
    report.followUp = followUp || report.followUp;

    // Save the updated report
    const updatedReport = await report.save();

    res.status(200).json(updatedReport);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Delete a medical report by ID
export const deleteMedicalReport = async (req, res) => {
  const { reportId } = req.params;

  try {
    // Find and delete the medical report
    const report = await VetMedicalReport.findByIdAndDelete(reportId);

    if (!report) {
      return res.status(404).json({ message: 'Medical report not found' });
    }

    res.status(200).json({ message: 'Medical report deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get a medical report by ID
export const getMedicalReportById = async (req, res) => {
  const { reportId } = req.params;

  try {
    // Find the report by ID and populate the pet and vetDoctor
    const report = await VetMedicalReport.findById(reportId)
      .populate('pet', 'petName image') // Populate pet details (name, image)
      .populate('vetDoctor', 'petName email'); // Populate vetDoctor details (name, email)

    if (!report) {
      return res.status(404).json({ message: 'Medical report not found' });
    }

    res.status(200).json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get all medical reports for a specific veterinary doctor
export const getMedicalReportsByVet = async (req, res) => {
  const { vetDoctorId } = req.params;

  try {
    // Find all reports created by a specific veterinary doctor
    const reports = await VetMedicalReport.find({ vetDoctor: vetDoctorId })
      .populate('pet', 'petName image') // Populate pet details
      .populate('vetDoctor', 'petName email'); // Populate vetDoctor details

    if (reports.length === 0) {
      // Return an empty object instead of a 404 error
      return res.status(200).json([]);
    }

    res.status(200).json(reports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};


