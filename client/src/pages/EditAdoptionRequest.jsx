import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, ArrowLeft, CheckCircle, XCircle, Heart, UserCircle, Info, FileText, Phone, Mail, Home } from "lucide-react";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EditAdoptionRequest() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [adoptionRequest, setAdoptionRequest] = useState(null);
  const [formData, setFormData] = useState({
    reasonForAdoption: "",
    carePlan: "",
    adopterPhone: "",
    adopterEmail: "",
    adopterAddress: "",
    adoptionAgreement: false,
    adopterExperience: "",
    howWillCare: "",
    adoptionNotes: "",
    status: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchAdoptionRequest = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get(`/adoptions/${requestId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Set form data using fetched adoption request data
        setAdoptionRequest(response.data);
        setFormData({
          reasonForAdoption: response.data.reasonForAdoption,
          carePlan: response.data.carePlan,
          adopterPhone: response.data.adopterPhone,
          adopterEmail: response.data.adopter.email, // Get email from adopter object
          adopterAddress: response.data.adopterAddress,
          adoptionAgreement: response.data.adoptionAgreement,
          adopterExperience: response.data.adopterExperience,
          howWillCare: response.data.howWillCare,
          adoptionNotes: response.data.adoptionNotes,
          status: response.data.status,
        });
      } catch (error) {
        console.error("Error fetching adoption request data:", error);
        setSubmitStatus({
          type: "error",
          message: "Error fetching adoption request details.",
        });
      }
    };

    fetchAdoptionRequest();
  }, [requestId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      [name]: checked,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    // Phone number validation (Max 10 digits)
    if (formData.adopterPhone && !/^\d{10}$/.test(formData.adopterPhone)) {
      newErrors.adopterPhone = "Please enter a valid 10-digit phone number";
    }

    // Ensure the address contains no special characters except commas, spaces, and periods
    if (formData.adopterAddress && /[^a-zA-Z0-9, .]/.test(formData.adopterAddress)) {
      newErrors.adopterAddress = "Address can only contain letters, numbers, commas, spaces, and periods";
    }

    // Adoption Details text areas cannot have special characters and cannot start with a number
    const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text); // Only letters, numbers, spaces, commas, and periods

    if (formData.reasonForAdoption && !isValidText(formData.reasonForAdoption)) {
      newErrors.reasonForAdoption = "Reason cannot contain special characters";
    } else if (formData.reasonForAdoption && /^\d/.test(formData.reasonForAdoption)) {
      newErrors.reasonForAdoption = "Reason cannot start with a number";
    }

    if (formData.carePlan && !isValidText(formData.carePlan)) {
      newErrors.carePlan = "Care plan cannot contain special characters";
    } else if (formData.carePlan && /^\d/.test(formData.carePlan)) {
      newErrors.carePlan = "Care plan cannot start with a number";
    }

    if (formData.adopterExperience && !isValidText(formData.adopterExperience)) {
      newErrors.adopterExperience = "Experience cannot contain special characters";
    } else if (formData.adopterExperience && /^\d/.test(formData.adopterExperience)) {
      newErrors.adopterExperience = "Experience cannot start with a number";
    }

    if (formData.howWillCare && /^[^a-zA-Z0-9]/.test(formData.howWillCare)) {
      newErrors.howWillCare = "Care description cannot start with special characters or a dot";
    } else if (formData.howWillCare && !isValidText(formData.howWillCare)) {
      newErrors.howWillCare = "Care description cannot contain special characters";
    } else if (formData.howWillCare && /^\d/.test(formData.howWillCare)) {
      newErrors.howWillCare = "Care description cannot start with a number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form before submitting
    if (!validateForm()) {
      setSubmitStatus({
        type: "error",
        message: "Please fix the errors in the form.",
      });

      return;
    }

    // Ensure Adoption Agreement is checked before saving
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
      const token = localStorage.getItem("token");

      const response = await api.put(
        `/adoptions/${requestId}`,
        { ...formData },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSubmitStatus({
        type: "success",
        message: "Adoption request updated successfully!",
      });
      setTimeout(() => navigate("/adoptions"), 2000);
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Failed to update adoption request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (section) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!adoptionRequest) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="p-8 rounded-xl shadow-md text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
        <p className="text-gray-700">Loading adoption request details...</p>
      </div>
    </div>
  );

  return (

    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header Section */}
          <div className="bg-teal-700 text-white p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigate("/adoptions")}
                className="flex items-center gap-2 text-white hover:text-teal-200 transition-colors p-2 rounded-lg hover:bg-teal-600"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <h1 className="text-2xl md:text-3xl font-bold text-center w-full">Edit Adoption Request</h1>
              <div className="bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 whitespace-nowrap">
                <Info className="h-4 w-4" />
                <span className="font-semibold">Request ID: {adoptionRequest._id}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar */}
            <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
              <div className="sticky top-6 space-y-6">
                {/* Status Card */}
                <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                      <Clock className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Request Status</h3>
                  </div>
                  <div className="bg-orange-100 text-orange-700 px-3 py-2 rounded-md text-sm font-medium">
                    {adoptionRequest.status}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    The adoption request is under review. Please wait for confirmation or further instructions.
                  </p>
                </div>

                {/* Quick Navigation */}
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-semibold text-gray-800 mb-3">Navigation</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => scrollToSection("pet")}
                      className="w-full text-left flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <Heart className="h-4 w-4" />
                      <span>Pet Details</span>
                    </button>
                    <button
                      onClick={() => scrollToSection("adopter")}
                      className="w-full text-left flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <UserCircle className="h-4 w-4" />
                      <span>Adopter Info</span>
                    </button>
                    <button
                      onClick={() => scrollToSection("details")}
                      className="w-full text-left flex items-center gap-2 p-2 text-teal-700 hover:bg-teal-50 rounded-md transition-colors"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Adoption Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4 p-6">
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Pet Details Section */}
                <div id="pet" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Pet Details
                  </h2>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-36 h-36 rounded-xl overflow-hidden border border-gray-300 flex-shrink-0">
                      <img
                        src={adoptionRequest.pet.image}
                        alt={adoptionRequest.pet.petName}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                      <div><strong className="text-teal-700">Name:</strong> {adoptionRequest.pet.petName}</div>
                      <div><strong className="text-teal-700">Breed:</strong> {adoptionRequest.pet.breed}</div>
                      <div><strong className="text-teal-700">Age:</strong> {adoptionRequest.pet.age}</div>
                      <div><strong className="text-teal-700">Sex:</strong> {adoptionRequest.pet.sex}</div>
                      <div><strong className="text-teal-700">Weight:</strong> {adoptionRequest.pet.weight}</div>
                      <div className="sm:col-span-2"><strong className="text-teal-700">Description:</strong> {adoptionRequest.pet.blurb}</div>
                    </div>
                  </div>
                </div>

                {/* Adopter Information Section */}
                <div id="adopter" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                    <UserCircle className="h-5 w-5" />
                    Adopter Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                        <UserCircle className="h-5 w-5 text-gray-400" />
                        <span>{adoptionRequest.adopter.name}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Phone className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="tel"
                          name="adopterPhone"
                          value={formData.adopterPhone}
                          onChange={handleChange}
                          className={`w-full pl-10 p-3 border ${errors.adopterPhone ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                          required
                          id="adopterPhone"
                        />
                      </div>
                        {errors.adopterPhone && <p className="mt-1 text-sm text-red-600">{errors.adopterPhone}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="email"
                            name="adopterEmail"
                            value={formData.adopterEmail}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg bg-gray-50"
                            disabled
                          />
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                        <div className="relative">
                          <div className="absolute top-3 left-3 pointer-events-none">
                            <Home className="h-5 w-5 text-gray-400" />
                          </div>
                          <textarea
                            name="adopterAddress"
                            value={formData.adopterAddress}
                            onChange={handleChange}
                            className={`w-full pl-10 p-3 border ${errors.adopterAddress ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                            rows="3"
                            required
                            id="adopterAddress"
                          />
                        </div>
                        {errors.adopterAddress && <p className="mt-1 text-sm text-red-600">{errors.adopterAddress}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Adoption Details Section */}
                  <div id="details" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Adoption Details
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Adoption *</label>
                        <textarea
                          name="reasonForAdoption"
                          value={formData.reasonForAdoption}
                          onChange={handleChange}
                          className={`w-full p-3 border ${errors.reasonForAdoption ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                          rows="4"
                          required
                          placeholder="Why do you want to adopt this pet?"
                          id="reasonForAdoption"
                        />
                        {errors.reasonForAdoption && <p className="mt-1 text-sm text-red-600">{errors.reasonForAdoption}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Care Plan *</label>
                        <textarea
                          name="carePlan"
                          value={formData.carePlan}
                          onChange={handleChange}
                          className={`w-full p-3 border ${errors.carePlan ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                          rows="4"
                          required
                          placeholder="Describe how you will care for this pet including diet, exercise, grooming, and veterinary care."
                          id="carePlan"
                        />
                        {errors.carePlan && <p className="mt-1 text-sm text-red-600">{errors.carePlan}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">What is your experience with pets? *</label>
                        <textarea
                          name="adopterExperience"
                          value={formData.adopterExperience}
                          onChange={handleChange}
                          className={`w-full p-3 border ${errors.adopterExperience ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                          rows="3"
                          required
                          placeholder="Please describe your experience."
                          id="adopterExperience"
                        />
                        {errors.adopterExperience && <p className="mt-1 text-sm text-red-600">{errors.adopterExperience}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">How will you ensure the pet's well-being? *</label>
                        <textarea
                          name="howWillCare"
                          value={formData.howWillCare}
                          onChange={handleChange}
                          className={`w-full p-3 border ${errors.howWillCare ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                          rows="3"
                          required
                          placeholder="Describe how you plan to ensure the pet's happiness and safety."
                          id="howWillCare"
                        />
                        {errors.howWillCare && <p className="mt-1 text-sm text-red-600">{errors.howWillCare}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Adoption Agreement Section */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="text-xl font-semibold text-teal-800 mb-4">Adoption Agreement</h2>
                    <div className="p-4 bg-teal-50 rounded-lg border border-teal-200 mb-4">
                      <p className="text-sm text-teal-800">
                        By checking this box, you agree to provide proper care for the pet, including adequate food, water, shelter,
                        veterinary care, and companionship. You also agree to comply with all adoption requirements and return the pet
                        to the shelter if you can no longer care for it.
                      </p>
                    </div>
                    <div className={`flex items-start gap-3 p-3 rounded-lg ${errors.adoptionAgreement ? 'bg-red-50 border border-red-200' : ''}`}>
                      <input
                        type="checkbox"
                        name="adoptionAgreement"
                        checked={formData.adoptionAgreement}
                        onChange={handleCheckboxChange}
                        required
                        className="h-5 w-5 text-teal-600 mt-1"
                        id="adoptionAgreement"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        I agree to provide proper care and follow all adoption requirements. *
                      </label>
                    </div>
                    {errors.adoptionAgreement && <p className="mt-1 ml-8 text-sm text-red-600">{errors.adoptionAgreement}</p>}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col-reverse sm:flex-row justify-between gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => navigate("/adoptions")}
                      className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </button>
                  </div>

                  {/* Toast Message */}
                  {submitStatus && (
                    <div
                      className={`mt-4 p-4 rounded-lg ${submitStatus.type === "success"
                        ? "bg-teal-100 text-teal-800 border border-teal-200"
                        : "bg-red-100 text-red-800 border border-red-200"}`}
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
