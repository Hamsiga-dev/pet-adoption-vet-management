import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";
import { ArrowLeft, Loader2, Save, Upload } from "lucide-react";

export default function EditAdoptPet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    petName: "",
    breed: "",
    age: "",
    sex: "",
    weight: "",
    image: "",   // existing image URL from backend
    blurb: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // NEW: local image upload state
  const [newImageFile, setNewImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");   // local preview of selected file
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadErr, setUploadErr] = useState("");

  useEffect(() => {
    const loadPet = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await api.get(`/adoptPets/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setForm({
          petName: data.petName || "",
          breed: data.breed || "",
          age: data.age || "",
          sex: data.sex || "",
          weight: data.weight || "",
          image: data.image || "",   // show this initially
          blurb: data.blurb || "",
        });
      } catch (e) {
        console.error(e);
        setErrorMsg("Unable to load pet details for editing.");
      } finally {
        setLoading(false);
      }
    };
    loadPet();

    // cleanup preview URL on unmount
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // NEW: handle local file selection (no upload yet)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setUploadErr("");
    if (!file) {
      setNewImageFile(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl("");
      }
      return;
    }
    // optional: basic type/size guard (e.g., < 5MB)
    if (!file.type.startsWith("image/")) {
      setUploadErr("Please choose a valid image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadErr("Image must be less than 5MB.");
      return;
    }
    setNewImageFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  // NEW: upload helper (imgBB)
  const uploadToImgBB = async (file) => {
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=11de4658f6b8ca8df0592a631b46a634`, {
      method: "POST",
      body: fd,
    });
    const json = await res.json();
    if (!json.success) {
      throw new Error(json?.error?.message || "Image upload failed");
    }
    // You can use json.data.url or display_url; url is fine
    return json.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");

    try {
      const token = localStorage.getItem("token");

      // If user picked a new file, upload it first
      let uploadedUrl = null;
      if (newImageFile) {
        setUploadingImg(true);
        uploadedUrl = await uploadToImgBB(newImageFile);
        setUploadingImg(false);
      }

      // Build payload; only include image if a new one was chosen
      const payload = {
        petName: form.petName,
        breed: form.breed,
        age: form.age,
        sex: form.sex,
        weight: form.weight,
        blurb: form.blurb,
        ...(uploadedUrl ? { image: uploadedUrl } : {}), // ✅ keep old image if not replaced
      };

      await api.put(`/adoptPets/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Go back to details page
      navigate(`/adoptPet/${id}`, { replace: true });
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err?.message || err?.response?.data?.message || "Failed to update pet. Try again."
      );
    } finally {
      setSaving(false);
      setUploadingImg(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h1 className="text-xl font-bold text-gray-900">Edit Pet</h1>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Basic fields (unchanged) */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Pet Name</label>
              <input
                type="text"
                name="petName"
                value={form.petName}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Breed</label>
                <input
                  type="text"
                  name="breed"
                  value={form.breed}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Age</label>
                <input
                  type="text"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Sex</label>
                <select
                  name="sex"
                  value={form.sex}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Weight</label>
                <input
                  type="text"
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* 🔥 Image upload to ImgBB */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pet Image
              </label>

              {/* file input */}
              <label className="flex items-center justify-center gap-2 w-full cursor-pointer rounded-lg border border-dashed border-gray-300 p-4 hover:bg-gray-50">
                <Upload className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-700">
                  {newImageFile ? newImageFile.name : "Click to choose an image"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>

              {uploadErr && (
                <p className="mt-2 text-sm text-red-600">{uploadErr}</p>
              )}

              {/* preview: show new preview if selected; otherwise existing image */}
              <div className="mt-3">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="New preview"
                    className="rounded-lg w-full h-48 object-cover border border-gray-200"
                  />
                ) : form.image ? (
                  <img
                    src={form.image}
                    alt="Current"
                    className="rounded-lg w-full h-48 object-cover border border-gray-200"
                  />
                ) : null}
              </div>

              {newImageFile && (
                <p className="mt-2 text-xs text-gray-500">
                  New image will replace the current one when you save.
                </p>
              )}
              {!newImageFile && form.image && (
                <p className="mt-2 text-xs text-gray-500">
                  No new image selected. The current image will be kept.
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="blurb"
                value={form.blurb}
                onChange={handleChange}
                rows="4"
                className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={saving || uploadingImg}
              className={`w-full flex justify-center items-center gap-2 py-2.5 rounded-lg text-white font-medium ${
                saving || uploadingImg
                  ? "bg-emerald-400 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {saving || uploadingImg ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> {uploadingImg ? "Uploading image..." : "Saving..."}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
