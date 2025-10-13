import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowLeft,
  Save,
  Upload,
  Camera,
  Loader2,
  Hash,
  Calendar,
  Scale,
  User,
  FileText,
  Shield
} from "lucide-react";

export default function EditVetPetPage() {
  const { petId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    petName: "",
    breed: "",
    age: "",
    sex: "",
    weight: "",
    blurb: "",
    image: "",
  });
  const [originalImage, setOriginalImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageFile(null);
      setImagePreview("");
      return;
    }
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) {
      setErrors((p) => ({ ...p, image: "Please choose a JPG, PNG, WEBP, or GIF image." }));
      setImageFile(null);
      setImagePreview("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((p) => ({ ...p, image: "Image must be 5MB or smaller." }));
      setImageFile(null);
      setImagePreview("");
      return;
    }
    setErrors((p) => {
      const { image, ...rest } = p;
      return rest;
    });
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const err = {};
    const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text);
    if (!form.petName.trim()) err.petName = "Pet name is required";
    else if (!isValidText(form.petName)) err.petName = "No special characters";
    if (!form.breed.trim()) err.breed = "Breed is required";
    else if (!isValidText(form.breed)) err.breed = "No special characters";
    if (!form.age.trim()) err.age = "Age is required";
    if (!form.sex.trim()) err.sex = "Sex is required";
    if (!form.weight.trim()) err.weight = "Weight is required";
    else if (!/^\d+(\.\d+)?\s?(kg|Kg|KG)?$/.test(form.weight)) err.weight = "Use a number, e.g., 12 kg";
    if (!form.blurb.trim()) err.blurb = "Description is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const uploadToImgBB = async (file) => {
    const body = new FormData();
    body.append("image", file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=11de4658f6b8ca8df0592a631b46a634`, {
      method: "POST",
      body,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`ImgBB upload failed (${res.status}). ${text}`);
    }
    const data = await res.json();
    return data?.data?.display_url || data?.data?.url;
  };

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");

        const tryGet = async (path) =>
          api.get(path, { headers: { Authorization: `Bearer ${token}` } });

        let res;
        try {
          res = await tryGet(`/vetPets/${petId}`);
        } catch (e) {
          if (e?.response?.status === 404) {
            res = await tryGet(`/vetPets/pet/${petId}`);
          } else {
            throw e;
          }
        }

        const p = res.data;
        setForm({
          petName: p.petName || p.name || "",
          breed: p.breed || "",
          age: p.age || "",
          sex: p.sex || "",
          weight: p.weight || "",
          blurb: p.blurb || "",
          image: p.image || "",
        });
        setOriginalImage(p.image || "");
        setLoading(false);
      } catch (e) {
        console.error(e);
        setStatus({ type: "error", message: e?.response?.status === 404 ? "Pet not found." : "Failed to load pet." });
        setLoading(false);
      }
    })();
  }, [petId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({ type: "error", message: "Please fix the errors in the form." });
      return;
    }
    try {
      setSaving(true);
      setStatus(null);
      const token = localStorage.getItem("token");

      let imageUrl = originalImage;
      if (imageFile) {
        imageUrl = await uploadToImgBB(imageFile);
      }

      const payload = { ...form, image: imageUrl };

      await api.put(`/vetPets/${petId}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStatus({ type: "success", message: "Pet updated successfully!" });
      setTimeout(() => navigate(`/pet-details/${petId}`), 900);
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "Failed to update pet. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 transition-colors mb-6 group"
            >
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
              Back to Details
            </button>
            
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Edit Pet Profile
              </h1>
            </div>
            <p className="text-gray-600 text-lg">Update your patient's information and medical details</p>
          </div>

          {/* Main Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/60 overflow-hidden">
            <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" />
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Loader2 className="h-12 w-12 animate-spin text-emerald-600 mb-4" />
                <p className="text-gray-600">Loading pet information...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column - Image Upload */}
                  <div className="lg:col-span-1">
                    <div className="space-y-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
                          <Camera className="h-5 w-5 text-emerald-600" />
                          Pet Photo
                        </h3>
                        
                        <div className={`relative mx-auto w-48 h-48 rounded-2xl border-2 ${
                          errors.image ? "border-red-300" : "border-emerald-200"
                        } bg-emerald-50 overflow-hidden shadow-lg transition-all hover:shadow-xl`}>
                          {(imagePreview || originalImage) ? (
                            <img
                              src={imagePreview || originalImage}
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-center p-4">
                              <div>
                                <Camera className="h-12 w-12 text-emerald-400 mx-auto mb-3" />
                                <p className="text-gray-500 text-sm mb-1">No image selected</p>
                                <p className="text-gray-400 text-xs">JPG, PNG, WEBP, GIF</p>
                                <p className="text-gray-400 text-xs">Max 5MB</p>
                              </div>
                            </div>
                          )}
                          
                          <label className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm text-emerald-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-white transition-all cursor-pointer shadow-lg hover:shadow-xl border border-emerald-200">
                            <Upload className="h-4 w-4 inline mr-2" />
                            Change Photo
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/gif"
                              className="hidden"
                              onChange={handleImageChange}
                            />
                          </label>
                        </div>
                        
                        {errors.image && (
                          <p className="mt-3 text-red-600 bg-red-50 py-2 px-3 rounded-lg text-sm">
                            {errors.image}
                          </p>
                        )}
                        
                        {imageFile && (
                          <div className="mt-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                            <p className="text-emerald-700 text-sm font-medium">
                              New image selected:
                            </p>
                            <p className="text-emerald-600 text-xs mt-1">
                              {imageFile.name} ({Math.round(imageFile.size / 1024)} KB)
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Quick Stats */}
                      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <FileText className="h-4 w-4 text-emerald-600" />
                          Editing Tips
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                            Keep medical descriptions clear and concise
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                            Use consistent weight format (e.g., "12 kg")
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                            Include relevant behavioral notes
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Form Fields */}
                  <div className="lg:col-span-2">
                    <div className="space-y-6">
                      {/* Basic Information Section */}
                      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <User className="h-5 w-5 text-emerald-600" />
                          Basic Information
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Field
                            label="Pet Name *"
                            icon={<User className="h-4 w-4 text-emerald-600" />}
                            error={errors.petName}
                          >
                            <input
                              type="text"
                              name="petName"
                              value={form.petName}
                              onChange={handleChange}
                              className={`w-full p-3 rounded-xl border-2 ${
                                errors.petName 
                                  ? "border-red-300 bg-red-50" 
                                  : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                              } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none`}
                              placeholder="e.g., Bella"
                            />
                          </Field>

                          <Field
                            label="Breed *"
                            icon={<Hash className="h-4 w-4 text-emerald-600" />}
                            error={errors.breed}
                          >
                            <input
                              type="text"
                              name="breed"
                              value={form.breed}
                              onChange={handleChange}
                              className={`w-full p-3 rounded-xl border-2 ${
                                errors.breed 
                                  ? "border-red-300 bg-red-50" 
                                  : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                              } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none`}
                              placeholder="e.g., Labrador"
                            />
                          </Field>

                          <Field
                            label="Age *"
                            icon={<Calendar className="h-4 w-4 text-emerald-600" />}
                            error={errors.age}
                          >
                            <input
                              type="text"
                              name="age"
                              value={form.age}
                              onChange={handleChange}
                              className={`w-full p-3 rounded-xl border-2 ${
                                errors.age 
                                  ? "border-red-300 bg-red-50" 
                                  : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                              } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none`}
                              placeholder="e.g., 3 years"
                            />
                          </Field>

                          <Field
                            label="Sex *"
                            icon={<User className="h-4 w-4 text-emerald-600" />}
                            error={errors.sex}
                          >
                            <select
                              name="sex"
                              value={form.sex}
                              onChange={handleChange}
                              className={`w-full p-3 rounded-xl border-2 ${
                                errors.sex 
                                  ? "border-red-300 bg-red-50" 
                                  : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                              } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none`}
                            >
                              <option value="">Select</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                            </select>
                          </Field>

                          <Field
                            label="Weight *"
                            icon={<Scale className="h-4 w-4 text-emerald-600" />}
                            error={errors.weight}
                          >
                            <input
                              type="text"
                              name="weight"
                              value={form.weight}
                              onChange={handleChange}
                              className={`w-full p-3 rounded-xl border-2 ${
                                errors.weight 
                                  ? "border-red-300 bg-red-50" 
                                  : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                              } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none`}
                              placeholder="e.g., 12 kg"
                            />
                          </Field>
                        </div>
                      </div>

                      {/* Description Section */}
                      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <FileText className="h-5 w-5 text-emerald-600" />
                          Description *
                        </h3>
                        <Field error={errors.blurb}>
                          <textarea
                            name="blurb"
                            value={form.blurb}
                            onChange={handleChange}
                            rows={5}
                            className={`w-full p-4 rounded-xl border-2 ${
                              errors.blurb 
                                ? "border-red-300 bg-red-50" 
                                : "border-gray-200 hover:border-emerald-300 focus:border-emerald-500"
                            } bg-white transition-colors focus:ring-2 focus:ring-emerald-200 outline-none resize-none`}
                            placeholder="Behavior, medical notes, special needs…"
                          />
                        </Field>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-end items-center pt-8 mt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => navigate(`/pet-details/${petId}`)}
                    className="px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-3 px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium hover:from-emerald-700 hover:to-teal-700 transition-all disabled:opacity-70 shadow-lg hover:shadow-xl w-full sm:w-auto"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Saving Changes...
                      </>
                    ) : (
                      <>
                        <Save className="h-5 w-5" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>

                {/* Status */}
                {status && (
                  <div
                    className={`mt-6 p-4 rounded-2xl border ${
                      status.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {status.type === "success" ? (
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      ) : (
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      )}
                      {status.message}
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/* Field Component */
function Field({ label, icon, error, children }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          {icon}
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="text-red-600 text-sm bg-red-50 py-1 px-2 rounded-lg">
          {error}
        </p>
      )}
    </div>
  );
}