// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { ArrowLeft, CheckCircle, XCircle, Info, PawPrint, Upload } from "lucide-react";
// import api from "../config/api";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// export default function AddPet() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     petName: "",
//     breed: "",
//     age: "",
//     sex: "",
//     weight: "",
//     blurb: "",
//     image: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text);

//     if (!formData.petName.trim()) {
//       newErrors.petName = "Pet name is required";
//     } else if (!isValidText(formData.petName)) {
//       newErrors.petName = "Pet name cannot contain special characters";
//     }

//     if (!formData.breed.trim()) {
//       newErrors.breed = "Breed is required";
//     } else if (!isValidText(formData.breed)) {
//       newErrors.breed = "Breed cannot contain special characters";
//     }

//     if (!formData.age.trim()) {
//       newErrors.age = "Age is required";
//     }

//     if (!formData.sex.trim()) {
//       newErrors.sex = "Sex is required";
//     }

//     if (!formData.weight.trim()) {
//       newErrors.weight = "Weight is required";
//     } else if (!/^\d+(\.\d+)?\s?(kg|Kg|KG)?$/.test(formData.weight)) {
//       newErrors.weight = "Weight must be a number (e.g., 15 kg)";
//     }

//     if (!formData.blurb.trim()) {
//       newErrors.blurb = "Description is required";
//     }

//     if (!formData.image.trim()) {
//       newErrors.image = "Image URL is required";
//     } else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/.test(formData.image)) {
//       newErrors.image = "Please enter a valid image URL";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       setSubmitStatus({
//         type: "error",
//         message: "Please fix the errors in the form.",
//       });
//       return;
//     }

//     setIsSubmitting(true);
//     setSubmitStatus(null);

//     try {
//       await api.post("/pets", formData, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       setSubmitStatus({
//         type: "success",
//         message: "Pet added successfully!",
//       });

//       setTimeout(() => navigate("/pets"), 2000);
//     } catch (error) {
//       console.error("Error adding pet", error);
//       setSubmitStatus({
//         type: "error",
//         message: "Failed to add pet. Please try again.",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen bg-slate-50 p-4 md:p-8">
//         <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
//           {/* Header */}
//           <div className="bg-teal-700 text-white p-6 flex items-center gap-2">
//             <button
//               onClick={() => navigate("/pets")}
//               className="flex items-center gap-2 p-2 hover:bg-teal-600 rounded-lg"
//             >
//               <ArrowLeft className="h-5 w-5" /> Back
//             </button>
//             <h1 className="text-2xl md:text-3xl font-bold w-full text-center">
//               Add New Pet
//             </h1>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="p-6 space-y-6">
//             {/* Pet Info */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//               <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
//                 <PawPrint className="h-5 w-5" /> Pet Information
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Pet Name *
//                   </label>
//                   <input
//                     type="text"
//                     name="petName"
//                     value={formData.petName}
//                     onChange={handleChange}
//                     className={`w-full p-3 border ${
//                       errors.petName ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                     placeholder="Enter pet name"
//                   />
//                   {errors.petName && (
//                     <p className="mt-1 text-sm text-red-600">
//                       {errors.petName}
//                     </p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Breed *
//                   </label>
//                   <input
//                     type="text"
//                     name="breed"
//                     value={formData.breed}
//                     onChange={handleChange}
//                     className={`w-full p-3 border ${
//                       errors.breed ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                     placeholder="Enter breed"
//                   />
//                   {errors.breed && (
//                     <p className="mt-1 text-sm text-red-600">{errors.breed}</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Age *
//                   </label>
//                   <input
//                     type="text"
//                     name="age"
//                     value={formData.age}
//                     onChange={handleChange}
//                     className={`w-full p-3 border ${
//                       errors.age ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                     placeholder="e.g., 2 years"
//                   />
//                   {errors.age && (
//                     <p className="mt-1 text-sm text-red-600">{errors.age}</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Sex *
//                   </label>
//                   <select
//                     name="sex"
//                     value={formData.sex}
//                     onChange={handleChange}
//                     className={`w-full p-3 border ${
//                       errors.sex ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                   >
//                     <option value="">Select</option>
//                     <option value="Male">Male</option>
//                     <option value="Female">Female</option>
//                   </select>
//                   {errors.sex && (
//                     <p className="mt-1 text-sm text-red-600">{errors.sex}</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Weight *
//                   </label>
//                   <input
//                     type="text"
//                     name="weight"
//                     value={formData.weight}
//                     onChange={handleChange}
//                     className={`w-full p-3 border ${
//                       errors.weight ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                     placeholder="e.g., 12 kg"
//                   />
//                   {errors.weight && (
//                     <p className="mt-1 text-sm text-red-600">{errors.weight}</p>
//                   )}
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Description *
//                   </label>
//                   <textarea
//                     name="blurb"
//                     value={formData.blurb}
//                     onChange={handleChange}
//                     rows="3"
//                     className={`w-full p-3 border ${
//                       errors.blurb ? "border-red-500" : "border-gray-300"
//                     } rounded-lg`}
//                     placeholder="Describe the pet"
//                   />
//                   {errors.blurb && (
//                     <p className="mt-1 text-sm text-red-600">{errors.blurb}</p>
//                   )}
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Image URL *
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       name="image"
//                       value={formData.image}
//                       onChange={handleChange}
//                       className={`w-full p-3 border ${
//                         errors.image ? "border-red-500" : "border-gray-300"
//                       } rounded-lg pl-10`}
//                       placeholder="Enter image URL"
//                     />
//                     <Upload className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
//                   </div>
//                   {errors.image && (
//                     <p className="mt-1 text-sm text-red-600">{errors.image}</p>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Submit */}
//             <div className="flex justify-end gap-4 pt-4">
//               <button
//                 type="submit"
//                 className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? (
//                   <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full"></div>
//                 ) : (
//                   "Add Pet"
//                 )}
//               </button>
//             </div>

//             {/* Toast */}
//             {submitStatus && (
//               <div
//                 className={`mt-4 p-4 rounded-lg ${
//                   submitStatus.type === "success"
//                     ? "bg-teal-100 text-teal-800 border border-teal-200"
//                     : "bg-red-100 text-red-800 border border-red-200"
//                 }`}
//               >
//                 <div className="flex items-center">
//                   {submitStatus.type === "success" ? (
//                     <CheckCircle className="h-5 w-5 mr-2" />
//                   ) : (
//                     <XCircle className="h-5 w-5 mr-2" />
//                   )}
//                   {submitStatus.message}
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, Info, PawPrint, Upload, Image as ImageIcon } from "lucide-react";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AddPet() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    petName: "",
    breed: "",
    age: "",
    sex: "",
    weight: "",
    blurb: "",
    image: "", 
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageFile(null);
      setImagePreview("");
      return;
    }

    // Basic client-side validation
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

  const validateForm = () => {
    const newErrors = {};
    const isValidText = (text) => /^[A-Za-z0-9, .]*$/.test(text);

    if (!formData.petName.trim()) {
      newErrors.petName = "Pet name is required";
    } else if (!isValidText(formData.petName)) {
      newErrors.petName = "Pet name cannot contain special characters";
    }

    if (!formData.breed.trim()) {
      newErrors.breed = "Breed is required";
    } else if (!isValidText(formData.breed)) {
      newErrors.breed = "Breed cannot contain special characters";
    }

    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
    }

    if (!formData.sex.trim()) {
      newErrors.sex = "Sex is required";
    }

    if (!formData.weight.trim()) {
      newErrors.weight = "Weight is required";
    } else if (!/^\d+(\.\d+)?\s?(kg|Kg|KG)?$/.test(formData.weight)) {
      newErrors.weight = "Weight must be a number (e.g., 15 kg)";
    }

    if (!formData.blurb.trim()) {
      newErrors.blurb = "Description is required";
    }

    // For images we now require a FILE, not a URL typed by the user
    if (!imageFile) {
      newErrors.image = "Please choose an image file to upload.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const uploadToImgBB = async (file) => {
    const body = new FormData();
    body.append("image", file);
    // Optionally you can set a name:
    // body.append("name", `${formData.petName}-${Date.now()}`);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=11de4658f6b8ca8df0592a631b46a634`, {
      method: "POST",
      body,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`ImgBB upload failed (${res.status}). ${text}`);
    }

    const data = await res.json();
    // ImgBB returns multiple URLs; display_url is safe for embedding
    return data?.data?.display_url || data?.data?.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus({ type: "error", message: "Please fix the errors in the form." });
      return;
    }

    try {

      const token = localStorage.getItem("token");
      
      setIsSubmitting(true);
      setSubmitStatus(null);

      // 1) Upload image to ImgBB
      setIsUploading(true);
      const uploadedUrl = await uploadToImgBB(imageFile);
      setIsUploading(false);

      // 2) Submit pet with ImgBB URL
      const payload = {
        ...formData,
        image: uploadedUrl, 
      };

      await api.post("/adoptPets/create", payload, {
        headers: {
            Authorization: `Bearer ${token}`,
          },
      });

      setSubmitStatus({ type: "success", message: "Pet added successfully!" });
      setTimeout(() => navigate("/myAdoptedPets"), 1400);
    } catch (error) {
      console.error("Error adding pet", error);
      setSubmitStatus({
        type: "error",
        message:
          error?.message?.includes("ImgBB")
            ? "Image upload failed. Please try a smaller JPG/PNG/WEBP."
            : "Failed to add pet. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setIsUploading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-teal-700 text-white p-6 flex items-center gap-2">
            <button
              onClick={() => navigate("/myAdoptedPets")}
              className="flex items-center gap-2 p-2 hover:bg-teal-600 rounded-lg"
              type="button"
            >
              <ArrowLeft className="h-5 w-5" /> Back
            </button>
            <h1 className="text-2xl md:text-3xl font-bold w-full text-center">Add New Pet</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Pet Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-teal-800 mb-4 flex items-center gap-2">
                <PawPrint className="h-5 w-5" /> Pet Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pet Name *</label>
                  <input
                    type="text"
                    name="petName"
                    value={formData.petName}
                    onChange={handleChange}
                    className={`w-full p-3 border ${errors.petName ? "border-red-500" : "border-gray-300"} rounded-lg`}
                    placeholder="Enter pet name"
                  />
                  {errors.petName && <p className="mt-1 text-sm text-red-600">{errors.petName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Breed *</label>
                  <input
                    type="text"
                    name="breed"
                    value={formData.breed}
                    onChange={handleChange}
                    className={`w-full p-3 border ${errors.breed ? "border-red-500" : "border-gray-300"} rounded-lg`}
                    placeholder="Enter breed"
                  />
                  {errors.breed && <p className="mt-1 text-sm text-red-600">{errors.breed}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className={`w-full p-3 border ${errors.age ? "border-red-500" : "border-gray-300"} rounded-lg`}
                    placeholder="e.g., 2 years"
                  />
                  {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sex *</label>
                  <select
                    name="sex"
                    value={formData.sex}
                    onChange={handleChange}
                    className={`w-full p-3 border ${errors.sex ? "border-red-500" : "border-gray-300"} rounded-lg`}
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  {errors.sex && <p className="mt-1 text-sm text-red-600">{errors.sex}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weight *</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className={`w-full p-3 border ${errors.weight ? "border-red-500" : "border-gray-300"} rounded-lg`}
                    placeholder="e.g., 12 kg"
                  />
                  {errors.weight && <p className="mt-1 text-sm text-red-600">{errors.weight}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    name="blurb"
                    value={formData.blurb}
                    onChange={handleChange}
                    rows="3"
                    className={`w-full p-3 border ${errors.blurb ? "border-red-500" : "border-gray-300"} rounded-lg`}
                    placeholder="Describe the pet"
                  />
                  {errors.blurb && <p className="mt-1 text-sm text-red-600">{errors.blurb}</p>}
                </div>

                {/* Image Uploader (file) */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pet Photo *</label>

                  <div className="flex items-center gap-4">
                    <label className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <Upload className="h-5 w-5 text-gray-500" />
                      <span>Choose image</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        className="hidden"
                        onChange={handleImageChange}
                      />
                    </label>

                    {imageFile && (
                      <span className="text-sm text-gray-600 truncate max-w-[60%]">
                        {imageFile.name} ({Math.round(imageFile.size / 1024)} KB)
                      </span>
                    )}
                  </div>

                  {imagePreview ? (
                    <div className="mt-3">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-40 w-40 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  ) : (
                    <div className="mt-3 h-40 w-40 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                      <div className="flex flex-col items-center text-sm">
                        <ImageIcon className="h-6 w-6 mb-1" />
                        Preview
                      </div>
                    </div>
                  )}

                  {errors.image && <p className="mt-2 text-sm text-red-600">{errors.image}</p>}

                  {isUploading && (
                    <p className="mt-2 text-sm text-teal-700 flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      Uploading image…
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end gap-4 pt-4">
              <button
                type="submit"
                className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2 disabled:opacity-70"
                disabled={isSubmitting || isUploading}
              >
                {(isSubmitting || isUploading) ? (
                  <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full"></div>
                ) : (
                  "Add Pet"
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
      <Footer />
    </>
  );
}
