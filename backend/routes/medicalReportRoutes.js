import express from 'express';
import {
  createMedicalReport,
  updateMedicalReport,
  deleteMedicalReport,
  getMedicalReportById,
  getMedicalReportsByVet,
} from '../controllers/MedicalReportController.js';

const router = express.Router();

// Route to create a medical report
router.post('/create', createMedicalReport);

// Route to update an existing medical report
router.put('/:reportId', updateMedicalReport);

// Route to delete a medical report
router.delete('/:reportId', deleteMedicalReport);

// Route to get a specific medical report by ID
router.get('/:reportId', getMedicalReportById);

// Route to get all medical reports for a specific veterinary doctor
router.get('/vet/:vetDoctorId', getMedicalReportsByVet);


export default router;
