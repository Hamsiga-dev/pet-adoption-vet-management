import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import HomePage from './pages/HomePage'
import ProfilePage from "./pages/ProfilePage";
import VetMedicalRecordsPage from "./pages/VetMedicalRecordsPage";
import MedicalRecordView from "./pages/MedicalRecordView";
import MedicalRecordEdit from "./pages/MedicalRecordEdit";
import MedicalRecordCreate from "./pages/MedicalRecordCreate";
import AdoptionCertificate from './pages/AdoptionCertificate';
import ManageAdoptions from './pages/ManageAdoptions';
import EditAdoptionRequest from './pages/EditAdoptionRequest';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import AddAdoptionRequest from './pages/AddAdoptionRequest';
import PetListingPage from './pages/PetListingPage';

function App() {

  return (
    <>
      <Router>
      <Routes>
        {/*vet medical routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/medical-records/:vetId" element={<VetMedicalRecordsPage />} />
        <Route path="/medical-records/view/:recordId" element={<MedicalRecordView />} />
        <Route path="/medical-records/edit/:recordId" element={<MedicalRecordEdit />} />
        <Route path="/medical-records/new" element={<MedicalRecordCreate />} />

        {/*adoption routes */}
        <Route path="/adoptions" element={<ManageAdoptions />} />
        <Route 
          path="/adoptions/certificate/:requestId" 
          element={<AdoptionCertificate />} 
        />
        <Route 
          path="/adoptions/edit/:requestId" 
          element={<EditAdoptionRequest />} 
        />
        <Route 
          path="/login" 
          element={<LoginPage />} 
        />
        <Route 
          path="/signup" 
          element={<SignUpPage />} 
        />
        <Route 
          path="/adoptions/new/:petId" 
          element={<AddAdoptionRequest />} 
        />
        <Route 
          path="/dashboard" 
          element={<PetListingPage />} 
        />
      </Routes>
    </Router>
    </>
  )
}

export default App
