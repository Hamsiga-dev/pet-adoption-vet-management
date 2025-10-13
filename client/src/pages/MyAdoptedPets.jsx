import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";
import { 
  PawPrint, 
  Plus, 
  ArrowLeft, 
  Heart, 
  Calendar,
  MapPin,
  Eye,
  Users,
  Home,
  Shield,
  Star,
  Search,
  Filter,
  Trash2
} from "lucide-react";

export default function MyAdoptedPets() {
  const [user, setUser] = useState(null);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Not authenticated");

        const { data: me } = await api.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(me);

        const { data } = await api.get(`/adoptPets/mypets/${me._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPets(data || []);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setErrorMsg("Failed to load pets.");
        setLoading(false);
      }
    };
    run();
  }, []);

  const isShelter = user?.role === "shelter_staff";

  // DELETE handler
  const handleDelete = async (petId, petName) => {
    const ok = window.confirm(`Delete "${petName || "this pet"}"? This cannot be undone.`);
    if (!ok) return;

    try {
      setDeletingId(petId);
      setErrorMsg("");

      const token = localStorage.getItem("token");
      await api.delete(`/adoptPets/${petId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Optimistic UI: remove from list
      setPets((prev) => prev.filter((p) => (p._id || p.id) !== petId));
    } catch (err) {
      console.error("Delete failed:", err);
      setErrorMsg(
        err?.response?.data?.message ||
          (err?.response?.status === 403
            ? "You are not allowed to delete this pet."
            : "Failed to delete pet. Try again.")
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Filter pets by search term
  const filteredPets = pets.filter((pet) => {
    const t = searchTerm.toLowerCase();
    return (
      pet.petName?.toLowerCase().includes(t) ||
      pet.breed?.toLowerCase().includes(t) ||
      pet.type?.toLowerCase().includes(t) ||
      pet.location?.toLowerCase().includes(t)
    );
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-emerald-200 rounded-full animate-spin border-t-emerald-600"></div>
              <PawPrint className="w-8 h-8 text-emerald-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
          <p className="text-gray-600 font-medium">Loading your pets...</p>
          <p className="text-gray-400 text-sm mt-2">Please wait while we fetch your companions</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {/* Main Content */}
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      {isShelter ? "Shelter Management" : "My Adopted Pets"}
                    </h1>
                    <p className="text-gray-600 mt-1 text-sm sm:text-base">
                      {isShelter
                        ? "Manage and track pets in your care"
                        : "Your beloved companions and family members"}
                    </p>
                  </div>
                </div>

                {isShelter && (
                  <Link
                    to="/addAdoptPet"
                    className="inline-flex items-center justify-center px-5 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors shadow-sm w-full sm:w-auto"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Pet
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Optional error toast */}
          {errorMsg && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
              {errorMsg}
            </div>
          )}

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Users className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total Pets</p>
                  <p className="text-xl font-bold text-gray-900">{pets.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Home className="w-5 h-5 text-blue-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <p className="text-base font-semibold text-gray-900">
                    {isShelter ? "In Shelter" : "Adopted"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Star className="w-5 h-5 text-amber-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-xl font-bold text-gray-900">{pets.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Health Status</p>
                  <p className="text-base font-semibold text-green-600">Verified</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Results Header */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search pets by name, breed, type, or location..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Filter className="w-4 h-4 mr-2 text-gray-400" />
                  <span>
                    Showing{" "}
                    <span className="font-semibold text-emerald-600">
                      {filteredPets.length}
                    </span>{" "}
                    of {pets.length} pets
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pets Grid */}
          {filteredPets.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200">
              <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Heart className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {searchTerm
                  ? "No pets found"
                  : isShelter
                  ? "No pets in your shelter"
                  : "No adopted pets yet"}
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {searchTerm
                  ? "Try adjusting your search terms to find what you're looking for."
                  : isShelter
                  ? "Start by adding pets to your shelter to help them find loving homes."
                  : "Browse available pets and start your adoption journey today."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {searchTerm ? (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Clear Search
                  </button>
                ) : (
                  <Link
                    to={isShelter ? "/addAdoptPet" : "/adopt"}
                    className="px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors inline-flex items-center justify-center"
                  >
                    {isShelter ? (
                      <>
                        <Plus className="w-5 h-5 mr-2" />
                        Add Your First Pet
                      </>
                    ) : (
                      <>
                        <PawPrint className="w-5 h-5 mr-2" />
                        Browse Available Pets
                      </>
                    )}
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors inline-flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Profile
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Results Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPets.map((pet) => {
                  const id = pet._id || pet.id;
                  return (
                    <div
                      key={id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden group"
                    >
                      {/* Image Section */}
                      <div className="relative overflow-hidden">
                        <img
                          src={pet.image}
                          alt={pet.petName}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          <span className="bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-semibold px-2 py-1 rounded">
                            {pet.breed || "Pet"}
                          </span>
                          <span className="bg-emerald-600 text-white text-xs font-semibold px-2 py-1 rounded">
                            {pet.age}
                          </span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                            {pet.petName || pet.name}
                          </h3>
                          <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded capitalize">
                            {pet.gender}
                          </span>
                        </div>

                        <p className="text-emerald-600 font-medium text-sm mb-4">
                          {pet.breed}
                        </p>

                        {/* Details */}
                        <div className="space-y-2 mb-4">
                          {pet.location && (
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                              <span className="truncate">{pet.location}</span>
                            </div>
                          )}
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                            <span>
                              Added {new Date(pet.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        {pet.blurb && (
                          <p className="text-sm text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                            {pet.blurb}
                          </p>
                        )}

                        {/* Action Buttons */}
                        <div className="flex space-x-3">
                          <Link
                            to={`/adoptPet/${id}`}
                            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-950 transition-colors text-sm"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Link>

                          {isShelter && (
                            <button
                              type="button"
                              onClick={() => handleDelete(id, pet.petName)}
                              disabled={deletingId === id}
                              className={`flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                deletingId === id
                                  ? "bg-red-300 cursor-not-allowed text-white"
                                  : "bg-red-500 hover:bg-red-800 text-white"
                              }`}
                              aria-label={`Delete ${pet.petName}`}
                              title={`Delete ${pet.petName}`}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              {deletingId === id ? "Deleting..." : "Delete"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom CTA */}
              <div className="mt-12 text-center">
                <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-3">
                    {isShelter ? "Making a Difference" : "Thank You for Adopting"}
                  </h3>
                  <p className="text-emerald-100 mb-6 max-w-2xl mx-auto text-lg">
                    {isShelter
                      ? "Your commitment to animal welfare helps create better lives for pets in need. Every pet you care for brings us closer to a world where every animal has a loving home."
                      : "Your adoption journey saves lives and creates forever bonds. Thank you for choosing to adopt and giving a pet a second chance at happiness."}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {!isShelter && (
                      <Link
                        to="/adopt"
                        className="inline-flex items-center justify-center px-6 py-3 bg-white text-emerald-600 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <PawPrint className="w-5 h-5 mr-2" />
                        Adopt Another Pet
                      </Link>
                    )}
                    <Link
                      to="/profile"
                      className="inline-flex items-center justify-center px-6 py-3 bg-transparent border border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Back to Profile
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
