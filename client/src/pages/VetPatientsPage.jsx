import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Stethoscope, Search, Loader2, PawPrint, ChevronLeft, Eye, MoreVertical } from "lucide-react";

export default function VetPatientsPage() {
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");
        const { data: user } = await api.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const { data } = await api.get(`/vetPets/mypets/${user._id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const list = Array.isArray(data) ? data : [];
        setPatients(list);
        setFiltered(list);
        setLoading(false);
      } catch (e) {
        console.error(e);
        setErr(
          e?.response?.status === 404
            ? "No endpoint found for vet patients. Create /vetPets/by-vet/:vetId or update the URL."
            : "Failed to load patients."
        );
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!q) {
      setFiltered(patients);
      return;
    }
    const term = q.toLowerCase();
    setFiltered(
      patients.filter((p) =>
        [
          p.petName,
          p.name,
          p.breed,
          p.sex,
          p.ownerName,
          p?.ownerId?.name,
        ]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
      )
    );
  }, [q, patients]);

  const toggleDropdown = (petId) => {
    setActiveDropdown(activeDropdown === petId ? null : petId);
  };

  const handleViewDetails = (petId) => {
    navigate(`/pet-details/${petId}`);
    setActiveDropdown(null);
  };

  const handleViewMedicalRecords = (petId) => {
    navigate(`/medical-records/${petId}`);
    setActiveDropdown(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="py-8 md:py-10">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
            {/* Header */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 transition self-start"
              >
                <ChevronLeft className="h-5 w-5" />
                Back
              </button>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search by name, breed, owner…"
                    className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-sm"
                  />
                </div>

                <Link
                  to="/addVetPet"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-white text-sm font-medium shadow-sm hover:bg-emerald-800 transition"
                >
                  <PawPrint className="h-4 w-4" />
                  Add Pet
                </Link>
              </div>
            </div>

            {/* Banner */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 shadow-sm mb-8">
              <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" />
              <div className="px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1.5 text-white shadow ring-1 ring-emerald-700/40">
                  <Stethoscope className="h-4 w-4 opacity-90" />
                  <span className="text-sm font-semibold tracking-wide">My Treated Patients</span>
                </div>
                <p className="text-slate-700 text-sm flex-1">
                  A consolidated list of animals you've provided care for. Click on any pet to view detailed information and medical history.
                </p>
              </div>
            </div>

            {/* Stats */}
            {!loading && !err && patients.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  <div className="text-2xl font-bold text-emerald-700">{patients.length}</div>
                  <div className="text-sm text-emerald-600">Total Patients</div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                  <div className="text-2xl font-bold text-blue-700">{new Set(patients.map(p => p.breed)).size}</div>
                  <div className="text-sm text-blue-600">Different Breeds</div>
                </div>
              </div>
            )}

            {/* Content */}
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-700" />
              </div>
            ) : err ? (
              <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 text-center">
                {err}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <PawPrint className="h-12 w-12 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-emerald-800 mb-2">No patients found</h3>
                <p className="text-emerald-700 mb-4">
                  {q ? "No patients match your search criteria." : "You haven't added any patients yet."}
                </p>
                <Link 
                  to="/addVetPet" 
                  className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition"
                >
                  <PawPrint className="h-4 w-4" />
                  Add Your First Patient
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((pet) => (
                  <div
                    key={pet._id || pet.id}
                    className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-emerald-300"
                  >
                    {/* Dropdown Menu */}
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDropdown(pet._id);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      
                      {activeDropdown === pet._id && (
                        <div className="absolute right-0 top-8 mt-1 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-10">
                          <button
                            onClick={() => handleViewDetails(pet._id)}
                            className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                          >
                            <Eye className="h-4 w-4" />
                            View Pet Details
                          </button>
                          <button
                            onClick={() => handleViewMedicalRecords(pet._id)}
                            className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                          >
                            <Stethoscope className="h-4 w-4" />
                            Medical Records
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Pet Image */}
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={pet.image}
                        alt={pet.petName || pet.name}
                        className="h-16 w-16 rounded-xl object-cover ring-2 ring-emerald-300/60 shadow-sm"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-900 truncate">
                              {pet.petName || pet.name}
                            </h3>
                            {pet.breed && (
                              <span className="inline-block mt-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
                                {pet.breed}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pet Details */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Age</span>
                        <span className="font-medium text-slate-900">{pet.age || "Not specified"}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Sex</span>
                        <span className="font-medium text-slate-900">{pet.sex || "Not specified"}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Weight</span>
                        <span className="font-medium text-slate-900">{pet.weight || "Not specified"}</span>
                      </div>
                      {pet?.ownerId?.name && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Owner</span>
                          <span className="font-medium text-slate-900 truncate ml-2">{pet.ownerId.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-slate-100">
                      <button
                        onClick={() => handleViewDetails(pet._id)}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                      >
                        <Eye className="h-4 w-4" />
                        View Details
                      </button>
                      <button
                        onClick={() => handleViewMedicalRecords(pet._id)}
                        className="inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
                      >
                        <Stethoscope className="h-4 w-4" />
                        Records
                      </button>
                    </div>

                    {/* Quick Description */}
                    {pet.blurb && (
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-sm text-slate-600 line-clamp-2">{pet.blurb}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}