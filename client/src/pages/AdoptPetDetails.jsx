import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";
import { 
  ArrowLeft, 
  PawPrint, 
  Edit3, 
  FileText, 
  MapPin, 
  Calendar, 
  AlertTriangle,
  Heart,
  Share2,
  User,
  Scale,
  Clock
} from "lucide-react";

export default function AdoptPetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const run = async () => {
      try {
        const token = localStorage.getItem("token");

        let me = null;
        if (token) {
          const { data } = await api.get("/users/profile", {
            headers: { Authorization: `Bearer ${token}` },
          });
          me = data;
          setUser(me);
        }

        const { data: petRes } = await api.get(`/adoptPets/${id}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        setPet(petRes);
      } catch (e) {
        console.error(e);
        setErr("Unable to load pet details.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  const isShelter = user?.role === "shelter_staff";

  // Helper function to get gender icon
  const getGenderIcon = (gender) => {
    const genderLower = gender?.toLowerCase();
    if (genderLower === 'male') return '♂';
    if (genderLower === 'female') return '♀';
    return '⚧'; // neutral symbol for unknown/other
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <div className="flex items-center gap-3 text-emerald-700">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin" />
          <span className="font-medium text-lg">Loading pet details...</span>
        </div>
      </div>
    );
  }

  if (err || !pet) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-emerald-50 pt-20">
          <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-emerald-100">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-rose-600" />
              </div>
              <h2 className="text-2xl font-bold text-rose-700 mb-2">Pet Not Available</h2>
              <p className="text-gray-600 mb-6">{err || "This pet may have been adopted or is no longer available."}</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-200 bg-white text-emerald-700 font-medium hover:bg-emerald-50 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" /> Go Back
                </button>
                <Link
                  to="/adopt"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
                >
                  <PawPrint className="w-5 h-5" /> Browse Pets
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4 py-2">
          {/* Header with Actions */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-emerald-700 font-medium hover:bg-emerald-50 transition-colors self-start"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Pets
            </button>

            {/* Shelter-only actions */}
            {isShelter && (
              <div className="flex items-center gap-3 flex-wrap">
                <Link
                  to={`/adoptions/pet/${pet._id || pet.id}`}
                  className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-6 py-3 text-white font-medium hover:bg-emerald-700 transition-colors"
                >
                  <FileText className="w-5 h-5" />
                  View Adoption Requests
                </Link>
                <Link
                  to={`/editAdoptPet/${pet._id || pet.id}`}
                  className="inline-flex items-center gap-3 rounded-xl border border-emerald-300 bg-white px-6 py-3 text-emerald-700 font-medium hover:bg-emerald-50 transition-colors"
                >
                  <Edit3 className="w-5 h-5" />
                  Edit Pet
                </Link>
              </div>
            )}
          </div>

          {/* Main Content Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Section */}
              <div className="relative bg-emerald-50">
                {imageError ? (
                  <div className="w-full h-96 lg:h-full flex items-center justify-center bg-emerald-100 min-h-[500px]">
                    <div className="text-center text-emerald-600">
                      <PawPrint className="w-16 h-16 mx-auto mb-4 opacity-40" />
                      <p className="text-lg font-medium">Image not available</p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={pet.image}
                    alt={pet.petName}
                    className="w-full h-96 lg:h-full object-cover min-h-[500px]"
                    onError={() => setImageError(true)}
                  />
                )}
                
                {/* Floating badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white px-4 py-2 text-sm font-medium shadow-lg">
                    <PawPrint className="w-4 h-4" />
                    {pet.breed || "Mixed Breed"}
                  </div>
                  {pet.status && (
                    <div className="inline-flex items-center gap-2 rounded-full bg-white text-emerald-700 px-4 py-2 text-sm font-medium shadow-lg border border-emerald-200">
                      <Heart className="w-4 h-4" />
                      {pet.status}
                    </div>
                  )}
                </div>
              </div>

              {/* Details Section */}
              <div className="p-8 lg:p-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">{pet.petName}</h1>
                    <p className="mt-2 text-xl text-emerald-700 font-semibold">{pet.breed}</p>
                  </div>
                  <button className="p-3 rounded-xl border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-colors">
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>

                {/* Key Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-center gap-3 text-emerald-700">
                      <User className="w-5 h-5" />
                      <div>
                        <p className="text-sm text-emerald-600">Age</p>
                        <p className="font-semibold text-lg">{pet.age || "Not specified"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-center gap-3 text-emerald-700">
                      <div className="w-5 h-5 flex items-center justify-center text-lg font-bold">
                        {getGenderIcon(pet.sex || pet.gender)}
                      </div>
                      <div>
                        <p className="text-sm text-emerald-600">Gender</p>
                        <p className="font-semibold text-lg">{pet.sex || pet.gender || "Not specified"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-center gap-3 text-emerald-700">
                      <Scale className="w-5 h-5" />
                      <div>
                        <p className="text-sm text-emerald-600">Weight</p>
                        <p className="font-semibold text-lg">{pet.weight || "Not specified"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-center gap-3 text-emerald-700">
                      <Calendar className="w-5 h-5" />
                      <div>
                        <p className="text-sm text-emerald-600">Added</p>
                        <p className="font-semibold text-lg">{new Date(pet.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location */}
                {pet.location && (
                  <div className="mb-8">
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <MapPin className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-sm text-emerald-600">Location</p>
                        <p className="font-semibold text-emerald-700">{pet.location}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* About Section */}
                {pet.blurb && (
                  <div className="mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-emerald-600" />
                      About {pet.petName}
                    </h2>
                    <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                      <p className="leading-relaxed text-gray-700 text-lg">{pet.blurb}</p>
                    </div>
                  </div>
                )}

                {/* Additional Information */}
                <div className="border-t border-emerald-100 pt-6">
                  <div className="flex items-center gap-2 text-sm text-emerald-600">
                    <Clock className="w-4 h-4" />
                    <span>Last updated: {new Date(pet.updatedAt || pet.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Adoption CTA for non-shelter users */}
          {!isShelter && (
            <div className="mt-8 text-center">
              <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Interested in adopting {pet.petName}?
                </h3>
                <p className="text-gray-600 mb-4">
                  Contact the shelter to learn more about the adoption process.
                </p>
                <button className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 text-white font-semibold hover:bg-emerald-700 transition-colors text-lg">
                  <Heart className="w-6 h-6" />
                  Start Adoption Process
                </button>
              </div>
            </div>
          )}

          {/* Footer note */}
          <div className="mt-8 text-center">
            <p className="text-sm text-emerald-600">
              {isShelter 
                ? "You have shelter management access for this pet." 
                : "Thank you for considering adoption! Every pet deserves a loving home."}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}