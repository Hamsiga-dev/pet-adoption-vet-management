// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { ArrowLeft, CheckCircle, XCircle, Heart, UserCircle, Info, FileText, Phone, Mail } from "lucide-react";
// import api from "../config/api";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// export default function AddAdoptionRequest() {
//     const { petId } = useParams();
//     const navigate = useNavigate();

//     const [pet, setPet] = useState(null);
//     const [currentUser, setCurrentUser] = useState({});
//     const [formData, setFormData] = useState({
//         reasonForAdoption: "",
//         carePlan: "",
//         adopterPhone: "",
//         adopterAddress: "",
//         adoptionAgreement: false,
//         adopterExperience: "",
//         howWillCare: "",
//         adoptionNotes: "",
//     });

//     const [errors, setErrors] = useState({});
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitStatus, setSubmitStatus] = useState(null);

//     useEffect(() => {
//         const fetchPetDetails = async () => {
//             try {
//                 const response = await api.get(`/adoptPets/${petId}`); // Fetch pet details by petId
//                 setPet(response.data);
//             } catch (error) {
//                 console.error("Error fetching pet details", error);
//                 setSubmitStatus({ type: "error", message: "Failed to load pet details." });
//             }
//         };

//         const fetchCurrentUser = async () => {
//             try {
//                 const token = localStorage.getItem('token'); // Get the token from localStorage
//                 if (!token) {
//                     setSubmitStatus({ type: "error", message: "You are not logged in." });
//                     return;
//                 }

//                 const response = await api.get("/users/profile", {
//                     headers: {
//                         Authorization: `Bearer ${token}`, // Send the token in the Authorization header
//                     },
//                 });
//                 setCurrentUser(response.data);
//             } catch (error) {
//                 console.error("Error fetching user data", error);
//                 setSubmitStatus({ type: "error", message: "Error fetching user data." });
//             }
//         };

//         fetchCurrentUser();
//         fetchPetDetails();
//     }, [petId]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//     };

//     const handleCheckboxChange = (e) => {
//         const { name, checked } = e.target;
//         setFormData({ ...formData, [name]: checked });
//     };

//     const scrollToSection = (section) => {
//         document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
//     };

//     const validateForm = () => {
//         const newErrors = {};

//         // Phone number validation (Max 10 digits)
//         if (formData.adopterPhone && !/^\d{10}$/.test(formData.adopterPhone)) {
//             newErrors.adopterPhone = "Please enter a valid 10-digit phone number";
//         }

//         // Ensure the address contains no special characters except commas, spaces, and periods
//         if (formData.adopterAddress && /[^a-zA-Z0-9, .]/.test(formData.adopterAddress)) {
//             newErrors.adopterAddress = "Address can only contain letters, numbers, commas, spaces, and periods";
//         }

//         // Adoption Details text areas cannot have special characters and cannot start with a number
//         const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text); // Only letters, numbers, spaces, commas, and periods

//         if (formData.reasonForAdoption && !isValidText(formData.reasonForAdoption)) {
//             newErrors.reasonForAdoption = "Reason cannot contain special characters";
//         } else if (formData.reasonForAdoption && /^\d/.test(formData.reasonForAdoption)) {
//             newErrors.reasonForAdoption = "Reason cannot start with a number";
//         }

//         if (formData.carePlan && !isValidText(formData.carePlan)) {
//             newErrors.carePlan = "Care plan cannot contain special characters";
//         } else if (formData.carePlan && /^\d/.test(formData.carePlan)) {
//             newErrors.carePlan = "Care plan cannot start with a number";
//         }

//         if (formData.adopterExperience && !isValidText(formData.adopterExperience)) {
//             newErrors.adopterExperience = "Experience cannot contain special characters";
//         } else if (formData.adopterExperience && /^\d/.test(formData.adopterExperience)) {
//             newErrors.adopterExperience = "Experience cannot start with a number";
//         }

//         if (formData.howWillCare && !isValidText(formData.howWillCare)) {
//             newErrors.howWillCare = "Care description cannot contain special characters";
//         } else if (formData.howWillCare && /^\d/.test(formData.howWillCare)) {
//             newErrors.howWillCare = "Care description cannot start with a number";
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         // Validate form before submitting
//         if (!validateForm()) {
//             setSubmitStatus({
//                 type: "error",
//                 message: "Please fix the errors in the form.",
//             });
//             return;
//         }

//         // Ensure Adoption Agreement is checked before saving
//         if (!formData.adoptionAgreement) {
//             setSubmitStatus({
//                 type: "error",
//                 message: "You must agree to the adoption terms.",
//             });
//             return;
//         }

//         setIsSubmitting(true);
//         setSubmitStatus(null);

//         try {
//             const response = await api.post(
//                 "/adoptions",
//                 { ...formData, pet: petId },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${localStorage.getItem("token")}`,
//                     },
//                 }
//             );
//             setSubmitStatus({
//                 type: "success",
//                 message: "Adoption request added successfully!",
//             });
//             setTimeout(() => navigate("/adoptions"), 2000);
//         } catch (error) {
//             setSubmitStatus({
//                 type: "error",
//                 message: "Failed to add adoption request. Please try again.",
//             });
//         } finally {
//             setIsSubmitting(false);
//         }
//     };


//     if (!pet) return (
//         <div className="min-h-screen flex items-center justify-center">
//             <div>Loading pet details...</div>
//         </div>
//     );

//     return (

//         <>
//             <Navbar />

//             <div className="min-h-screen bg-slate-50 p-4 md:p-8">
//                 <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
//                     {/* Header */}
//                     <div className="bg-teal-700 text-white p-6 flex flex-col md:flex-row items-center justify-between gap-4">
//                         <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 p-2 hover:bg-teal-600 rounded-lg">
//                             <ArrowLeft className="h-5 w-5" /> Back
//                         </button>
//                         <h1 className="text-2xl md:text-3xl font-bold text-center w-full">Add Adoption Request</h1>
//                     </div>

//                     <div className="flex flex-col lg:flex-row">
//                         {/* Sidebar Navigation */}
//                         <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
//                             <div className="sticky top-6 space-y-6">
//                                 {/* New Request Alert */}
//                                 <div className="bg-teal-100 border border-teal-300 text-teal-800 p-4 rounded-lg flex items-center gap-2">
//                                     <Info className="h-5 w-5" />
//                                     <span>Creating a new adoption request for <strong>{pet.petName}</strong></span>
//                                 </div>

//                                 <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
//                                     <h3 className="font-semibold text-gray-800 mb-3">Navigate Sections</h3>
//                                     <div className="space-y-2">
//                                         <button
//                                             onClick={() => scrollToSection("pet")}
//                                             className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
//                                         >
//                                             <Heart className="h-4 w-4" /> Pet Details
//                                         </button>
//                                         <button
//                                             onClick={() => scrollToSection("adopter")}
//                                             className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
//                                         >
//                                             <UserCircle className="h-4 w-4" /> Adopter Info
//                                         </button>
//                                         <button
//                                             onClick={() => scrollToSection("details")}
//                                             className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
//                                         >
//                                             <FileText className="h-4 w-4" /> Adoption Details
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Main Form */}
//                         <div className="lg:w-3/4 p-6">
//                             <form onSubmit={handleSubmit} className="space-y-8">
//                                 {/* Pet Details */}
//                                 <div id="pet" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                                     <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2"><Heart className="h-5 w-5" /> Pet Details</h2>
//                                     <div className="flex flex-col md:flex-row gap-6">
//                                         <div className="w-full md:w-36 h-36 rounded-xl overflow-hidden border border-gray-300 flex-shrink-0">
//                                             <img src={pet.image} alt={pet.petName} className="object-cover w-full h-full" />
//                                         </div>
//                                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
//                                             <div><strong className="text-teal-700">Name:</strong> {pet.petName}</div>
//                                             <div><strong className="text-teal-700">Breed:</strong> {pet.breed}</div>
//                                             <div><strong className="text-teal-700">Age:</strong> {pet.age}</div>
//                                             <div><strong className="text-teal-700">Sex:</strong> {pet.sex}</div>
//                                             <div><strong className="text-teal-700">Weight:</strong> {pet.weight}</div>
//                                             <div className="sm:col-span-2"><strong className="text-teal-700">Description:</strong> {pet.blurb}</div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Adopter Info */}
//                                 <div id="adopter" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                                     <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2"><UserCircle className="h-5 w-5" /> Adopter Info</h2>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
//                                             <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
//                                                 <UserCircle className="h-5 w-5 text-gray-400" /> <span>{currentUser.name}</span>
//                                             </div>
//                                         </div>
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
//                                             <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
//                                                 <Mail className="h-5 w-5 text-gray-400" /> <span>{currentUser.email}</span>
//                                             </div>
//                                         </div>
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <Phone className="h-5 w-5 text-gray-400" />
//                                                 </div>
//                                                 <input type="tel" name="adopterPhone" value={formData.adopterPhone} onChange={handleChange} className={`w-full pl-10 p-3 border ${errors.adopterPhone ? "border-red-500" : "border-gray-300"} rounded-lg`} placeholder="Enter phone number" required />
//                                             </div>
//                                             {errors.adopterPhone && <p className="mt-1 text-sm text-red-600">{errors.adopterPhone}</p>}
//                                         </div>
//                                         <div className="md:col-span-2">
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
//                                             <textarea name="adopterAddress" value={formData.adopterAddress} onChange={handleChange} className={`w-full p-3 border ${errors.adopterAddress ? "border-red-500" : "border-gray-300"} rounded-lg`} rows="3" placeholder="Enter full address" required />
//                                             {errors.adopterAddress && <p className="mt-1 text-sm text-red-600">{errors.adopterAddress}</p>}
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Adoption Details */}
//                                 <div id="details" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                                     <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2"><FileText className="h-5 w-5" /> Adoption Details</h2>
//                                     <div className="space-y-6">
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Adoption *</label>
//                                             <textarea name="reasonForAdoption" value={formData.reasonForAdoption} onChange={handleChange} rows="4" placeholder="Why do you want to adopt this pet?" className="w-full p-3 border border-gray-300 rounded-lg" required />
//                                             {errors.reasonForAdoption && <p className="mt-1 text-sm text-red-600">{errors.reasonForAdoption}</p>}
//                                         </div>
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Care Plan *</label>
//                                             <textarea name="carePlan" value={formData.carePlan} onChange={handleChange} rows="4" placeholder="Describe how you will care for this pet including diet, exercise, grooming, and veterinary care." className="w-full p-3 border border-gray-300 rounded-lg" required />
//                                             {errors.carePlan && <p className="mt-1 text-sm text-red-600">{errors.carePlan}</p>}
//                                         </div>
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">Experience with pets *</label>
//                                             <textarea name="adopterExperience" value={formData.adopterExperience} onChange={handleChange} rows="3" placeholder="Please describe your experience." className="w-full p-3 border border-gray-300 rounded-lg" required />
//                                             {errors.adopterExperience && <p className="mt-1 text-sm text-red-600">{errors.adopterExperience}</p>}
//                                         </div>
//                                         <div>
//                                             <label className="block text-sm font-medium text-gray-700 mb-2">How will you ensure pet's well-being? *</label>
//                                             <textarea name="howWillCare" value={formData.howWillCare} onChange={handleChange} rows="3" placeholder="Describe how you plan to ensure the pet's happiness and safety." className="w-full p-3 border border-gray-300 rounded-lg" required />
//                                             {errors.howWillCare && <p className="mt-1 text-sm text-red-600">{errors.howWillCare}</p>}
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Adoption Agreement */}
//                                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                                     <h2 className="text-xl font-semibold text-teal-800 mb-4">Adoption Agreement</h2>
//                                     <div className="p-4 bg-teal-50 rounded-lg border border-teal-200 mb-4">
//                                         <p className="text-sm text-teal-800">
//                                             By checking this box, you agree to provide proper care for the pet, including adequate food, water, shelter,
//                                             veterinary care, and companionship. You also agree to comply with all adoption requirements and return the pet
//                                             to the shelter if you can no longer care for it.
//                                         </p>
//                                     </div>
//                                     <div className={`flex items-start gap-3 p-3 rounded-lg ${errors.adoptionAgreement ? 'bg-red-50 border border-red-200' : ''}`}>
//                                         <input type="checkbox" name="adoptionAgreement" checked={formData.adoptionAgreement} onChange={handleCheckboxChange} required className="h-5 w-5 text-teal-600 mt-1" />
//                                         <label className="text-sm font-medium text-gray-700">
//                                             I agree to provide proper care and follow all adoption requirements. *
//                                         </label>
//                                     </div>
//                                     {errors.adoptionAgreement && <p className="mt-1 text-sm text-red-600">{errors.adoptionAgreement}</p>}
//                                 </div>

//                                 {/* Submit */}
//                                 <div className="flex justify-end gap-4 pt-4">
//                                     <button type="submit" className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2" disabled={isSubmitting}>
//                                         {isSubmitting ? <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full"></div> : "Add Request"}
//                                     </button>
//                                 </div>

//                                 {/* Toast */}
//                                 {submitStatus && (
//                                     <div className={`mt-4 p-4 rounded-lg ${submitStatus.type === "success" ? "bg-teal-100 text-teal-800 border border-teal-200" : "bg-red-100 text-red-800 border border-red-200"}`}>
//                                         <div className="flex items-center">
//                                             {submitStatus.type === "success" ? <CheckCircle className="h-5 w-5 mr-2" /> : <XCircle className="h-5 w-5 mr-2" />}
//                                             {submitStatus.message}
//                                         </div>
//                                     </div>
//                                 )}
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </>
//     );
// }



import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Heart,
  UserCircle,
  Info,
  FileText,
  Phone,
  Mail,
  ShieldAlert,
} from "lucide-react";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AddAdoptionRequest() {
  const { petId } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const [formData, setFormData] = useState({
    reasonForAdoption: "",
    carePlan: "",
    adopterPhone: "",
    adopterAddress: "",
    adoptionAgreement: false,
    adopterExperience: "",
    howWillCare: "",
    adoptionNotes: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // NEW: detect existing request by the same user for this pet
  const [hasExistingRequest, setHasExistingRequest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // get user (auth required for making a request)
        const token = localStorage.getItem("token");
        if (!token) {
          setSubmitStatus({ type: "error", message: "You are not logged in." });
          setLoading(false);
          return;
        }

        const [{ data: me }, { data: petData }] = await Promise.all([
          api.get("/users/profile", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          api.get(`/adoptPets/${petId}`, {
            headers: { Authorization: `Bearer ${token}` }, // ok if not required
          }),
        ]);

        setCurrentUser(me);
        setPet(petData);

        // optional: pre-check duplicate requests to improve UX
        // (endpoint returns the current user's requests)
        try {
          const { data: myRequests } = await api.get("/adoptions/myRequests", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const dup = (myRequests || []).some((r) => r.pet?._id === petId);
          setHasExistingRequest(dup);
        } catch {
          // if the endpoint returns []/404 earlier, ignore and rely on server on submit
          setHasExistingRequest(false);
        }
      } catch (error) {
        console.error("Init load error", error);
        setSubmitStatus({
          type: "error",
          message: "Failed to load pet or user details.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [petId]);

  // NEW: compute ownership — requires backend to return ownerId (string or objectId)
  // If your pet payload doesn’t include ownerId, add it on the backend.
  const isOwner = useMemo(() => {
    if (!pet || !currentUser?._id) return false;
    // ownerId may be an id string or an object (populated)
    const ownerId =
      typeof pet.ownerId === "object" && pet.ownerId !== null
        ? pet.ownerId._id || pet.ownerId.id
        : pet.ownerId;
    return ownerId && ownerId.toString() === currentUser._id.toString();
  }, [pet, currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData((f) => ({ ...f, [name]: checked }));
  };

  const scrollToSection = (section) => {
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validateForm = () => {
    const newErrors = {};

    // Phone number validation (Max 10 digits)
    if (formData.adopterPhone && !/^\d{10}$/.test(formData.adopterPhone)) {
      newErrors.adopterPhone = "Please enter a valid 10-digit phone number";
    }

    // Ensure the address contains no special characters except commas, spaces, and periods
    if (
      formData.adopterAddress &&
      /[^a-zA-Z0-9, .]/.test(formData.adopterAddress)
    ) {
      newErrors.adopterAddress =
        "Address can only contain letters, numbers, commas, spaces, and periods";
    }

    // Adoption Details text areas cannot have special characters and cannot start with a number
    const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text);

    if (formData.reasonForAdoption && !isValidText(formData.reasonForAdoption)) {
      newErrors.reasonForAdoption =
        "Reason cannot contain special characters";
    } else if (formData.reasonForAdoption && /^\d/.test(formData.reasonForAdoption)) {
      newErrors.reasonForAdoption = "Reason cannot start with a number";
    }

    if (formData.carePlan && !isValidText(formData.carePlan)) {
      newErrors.carePlan = "Care plan cannot contain special characters";
    } else if (formData.carePlan && /^\d/.test(formData.carePlan)) {
      newErrors.carePlan = "Care plan cannot start with a number";
    }

    if (formData.adopterExperience && !isValidText(formData.adopterExperience)) {
      newErrors.adopterExperience =
        "Experience cannot contain special characters";
    } else if (formData.adopterExperience && /^\d/.test(formData.adopterExperience)) {
      newErrors.adopterExperience = "Experience cannot start with a number";
    }

    if (formData.howWillCare && !isValidText(formData.howWillCare)) {
      newErrors.howWillCare =
        "Care description cannot contain special characters";
    } else if (formData.howWillCare && /^\d/.test(formData.howWillCare)) {
      newErrors.howWillCare =
        "Care description cannot start with a number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // UI-level blocks for owner/duplicate (server enforces too)
    if (isOwner) {
      setSubmitStatus({
        type: "error",
        message:
          "You cannot create an adoption request for your own pet.",
      });
      return;
    }

    if (hasExistingRequest) {
      setSubmitStatus({
        type: "error",
        message:
          "You already have an adoption request for this pet.",
      });
      return;
    }

    if (!validateForm()) {
      setSubmitStatus({
        type: "error",
        message: "Please fix the errors in the form.",
      });
      return;
    }

    if (!formData.adoptionAgreement) {
      setSubmitStatus({
        type: "error",
        message: "You must agree to the adoption terms.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await api.post(
        "/adoptions",
        { ...formData, pet: petId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setSubmitStatus({
        type: "success",
        message: "Adoption request added successfully!",
      });
      setTimeout(() => navigate("/adoptions"), 1500);
    } catch (error) {
      console.error("Create request error:", error);
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to add adoption request. Please try again.";
      setSubmitStatus({
        type: "error",
        message: msg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !pet) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div>Loading pet details...</div>
      </div>
    );
  }

  const disableSubmit = isOwner || hasExistingRequest || isSubmitting;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-teal-700 text-white p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <button
              onClick={() => navigate("/adoptPets")}
              className="flex items-center gap-2 p-2 hover:bg-teal-600 rounded-lg"
            >
              <ArrowLeft className="h-5 w-5" /> Back
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-center w-full">
              Add Adoption Request
            </h1>
          </div>

          {/* Owner / Duplicate banners */}
          {(isOwner || hasExistingRequest) && (
            <div className="px-6 py-6">
              <div className="flex items-start gap-3 rounded-lg border p-4
                bg-rose-50 border-rose-200 text-rose-800">
                <ShieldAlert className="w-5 h-5 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">
                    {isOwner
                      ? "You cannot create an adoption request for your own pet."
                      : "You already have an adoption request for this pet."}
                  </p>
                  <p className="mt-1 text-rose-700/80">
                    {isOwner
                      ? "If you wish to transfer ownership, use the pet management tools."
                      : "Please wait for the decision or edit your existing request."}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar Navigation */}
            <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
              <div className="sticky top-6 space-y-6">
                <div className="bg-teal-100 border border-teal-300 text-teal-800 p-4 rounded-lg flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  <span>
                    Creating a new adoption request for{" "}
                    <strong>{pet.petName}</strong>
                  </span>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Navigate Sections
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => scrollToSection("pet")}
                      className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <Heart className="h-4 w-4" /> Pet Details
                    </button>
                    <button
                      onClick={() => scrollToSection("adopter")}
                      className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <UserCircle className="h-4 w-4" /> Adopter Info
                    </button>
                    <button
                      onClick={() => scrollToSection("details")}
                      className="w-full flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <FileText className="h-4 w-4" /> Adoption Details
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className="lg:w-3/4 p-6">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Pet Details */}
                <div
                  id="pet"
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                >
                  <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                    <Heart className="h-5 w-5" /> Pet Details
                  </h2>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-36 h-36 rounded-xl overflow-hidden border border-gray-300 flex-shrink-0">
                      <img
                        src={pet.image}
                        alt={pet.petName}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                      <div>
                        <strong className="text-teal-700">Name:</strong>{" "}
                        {pet.petName}
                      </div>
                      <div>
                        <strong className="text-teal-700">Breed:</strong>{" "}
                        {pet.breed}
                      </div>
                      <div>
                        <strong className="text-teal-700">Age:</strong>{" "}
                        {pet.age}
                      </div>
                      <div>
                        <strong className="text-teal-700">Sex:</strong>{" "}
                        {pet.sex}
                      </div>
                      <div>
                        <strong className="text-teal-700">Weight:</strong>{" "}
                        {pet.weight}
                      </div>
                      <div className="sm:col-span-2">
                        <strong className="text-teal-700">Description:</strong>{" "}
                        {pet.blurb}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Adopter Info */}
                <div
                  id="adopter"
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                >
                  <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                    <UserCircle className="h-5 w-5" /> Adopter Info
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                        <UserCircle className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.name}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.email}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Phone className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="tel"
                          name="adopterPhone"
                          value={formData.adopterPhone}
                          onChange={handleChange}
                          className={`w-full pl-10 p-3 border ${
                            errors.adopterPhone ? "border-red-500" : "border-gray-300"
                          } rounded-lg`}
                          placeholder="Enter phone number"
                          required
                          disabled={disableSubmit}
                        />
                      </div>
                      {errors.adopterPhone && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.adopterPhone}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <textarea
                        name="adopterAddress"
                        value={formData.adopterAddress}
                        onChange={handleChange}
                        className={`w-full p-3 border ${
                          errors.adopterAddress ? "border-red-500" : "border-gray-300"
                        } rounded-lg`}
                        rows="3"
                        placeholder="Enter full address"
                        required
                        disabled={disableSubmit}
                      />
                      {errors.adopterAddress && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.adopterAddress}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Adoption Details */}
                <div
                  id="details"
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                >
                  <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5" /> Adoption Details
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason for Adoption *
                      </label>
                      <textarea
                        name="reasonForAdoption"
                        value={formData.reasonForAdoption}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Why do you want to adopt this pet?"
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        required
                        disabled={disableSubmit}
                      />
                      {errors.reasonForAdoption && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.reasonForAdoption}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Care Plan *
                      </label>
                      <textarea
                        name="carePlan"
                        value={formData.carePlan}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Describe how you will care for this pet including diet, exercise, grooming, and veterinary care."
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        required
                        disabled={disableSubmit}
                      />
                      {errors.carePlan && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.carePlan}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Experience with pets *
                      </label>
                      <textarea
                        name="adopterExperience"
                        value={formData.adopterExperience}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Please describe your experience."
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        required
                        disabled={disableSubmit}
                      />
                      {errors.adopterExperience && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.adopterExperience}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        How will you ensure pet's well-being? *
                      </label>
                      <textarea
                        name="howWillCare"
                        value={formData.howWillCare}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Describe how you plan to ensure the pet's happiness and safety."
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        required
                        disabled={disableSubmit}
                      />
                      {errors.howWillCare && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.howWillCare}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Adoption Agreement */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h2 className="text-xl font-semibold text-teal-800 mb-4">
                    Adoption Agreement
                  </h2>
                  <div className="p-4 bg-teal-50 rounded-lg border border-teal-200 mb-4">
                    <p className="text-sm text-teal-800">
                      By checking this box, you agree to provide proper care for
                      the pet, including adequate food, water, shelter,
                      veterinary care, and companionship. You also agree to
                      comply with all adoption requirements and return the pet
                      to the shelter if you can no longer care for it.
                    </p>
                  </div>
                  <div
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      errors.adoptionAgreement
                        ? "bg-red-50 border border-red-200"
                        : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="adoptionAgreement"
                      checked={formData.adoptionAgreement}
                      onChange={handleCheckboxChange}
                      required
                      className="h-5 w-5 text-teal-600 mt-1"
                      disabled={disableSubmit}
                    />
                    <label className="text-sm font-medium text-gray-700">
                      I agree to provide proper care and follow all adoption
                      requirements. *
                    </label>
                  </div>
                  {errors.adoptionAgreement && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.adoptionAgreement}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="flex justify-end gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={disableSubmit}
                    className={`px-6 py-3 rounded-lg text-white transition-colors flex items-center gap-2 ${
                      disableSubmit
                        ? "bg-teal-300 cursor-not-allowed"
                        : "bg-teal-600 hover:bg-teal-700"
                    }`}
                    title={
                      isOwner
                        ? "You are the owner of this pet"
                        : hasExistingRequest
                        ? "You already have a request for this pet"
                        : undefined
                    }
                  >
                    {isSubmitting ? (
                      <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full"></div>
                    ) : (
                      "Add Request"
                    )}
                  </button>
                </div>

                {/* Toast */}
                {submitStatus && (
                  <div
                    className={`mt-4 p-4 rounded-lg ${
                      submitStatus.type === "success"
                        ? "bg-teal-100 text-teal-800 border border-teal-200"
                        : "bg-red-100 text-red-800 border border-red-200"
                    }`}
                  >
                    <div className="flex items-center">
                      {submitStatus.type === "success" ? (
                        <CheckCircle className="h-5 w-5 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 mr-2" />
                      )}
                      {submitStatus.message}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
