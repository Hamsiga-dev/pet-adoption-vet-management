import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../config/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ChevronLeft,
  Stethoscope,
  Pencil,
  Loader2,
  PawPrint,
  Hash,
  Calendar,
  Scale,
  User,
} from "lucide-react";

export default function VetPetDetailsPage() {
  const { petId } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");
        // Primary attempt – adjust to your real endpoint if different
        const tryGet = async (path) =>
          api.get(path, { headers: { Authorization: `Bearer ${token}` } });

        let res;
        try {
          res = await tryGet(`/vetPets/${petId}`);
        } catch (e) {
          // Fallback if your route is /vetPets/pet/:petId
          if (e?.response?.status === 404) {
            res = await tryGet(`/vetPets/pet/${petId}`);
          } else {
            throw e;
          }
        }

        setPet(res.data);
        setLoading(false);
      } catch (e) {
        console.error(e);
        setErr(
          e?.response?.status === 404
            ? "Pet not found."
            : "Failed to load pet details."
        );
        setLoading(false);
      }
    })();
  }, [petId]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="py-8 md:py-10">
          <div className="mx-auto w-full max-w-5xl px-3 sm:px-4">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 transition"
              >
                <ChevronLeft className="h-5 w-5" />
                Back
              </button>

              {pet && (
                <div className="flex items-center gap-2">
                  <Link
                    to={`/medical-records/${pet._id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-white text-sm font-medium shadow-sm hover:bg-emerald-800 transition"
                  >
                    <Stethoscope className="h-4 w-4" />
                    Medical History
                  </Link>
                  <Link
                    to={`/editVetPet/${pet._id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    <Pencil className="h-4 w-4" />
                    Edit Pet
                  </Link>
                </div>
              )}
            </div>

            {/* Banner */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-300 bg-gray-50 shadow-sm mb-8">
              <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" />
              <div className="px-6 py-5 flex items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1.5 text-white shadow ring-1 ring-emerald-700/40">
                  <span className="text-[12px] font-semibold tracking-wide">Pet Details</span>
                  <PawPrint className="h-4 w-4 opacity-90" />
                </div>
                <p className="text-slate-700 text-sm">
                  Overview and quick actions for this patient.
                </p>
              </div>
            </div>

            {/* Content */}
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-700" />
              </div>
            ) : err ? (
              <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 text-center">
                {err}
              </div>
            ) : pet ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Image + Bio */}
                <div className="lg:col-span-1">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <img
                      src={pet.image}
                      alt={pet.petName || pet.name}
                      className="w-full aspect-[4/3] object-cover rounded-xl ring-2 ring-emerald-300/60 shadow-sm"
                    />
                    {pet.blurb && (
                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-1">Notes</h4>
                        <p className="text-sm text-slate-600 whitespace-pre-line">{pet.blurb}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Details */}
                <div className="lg:col-span-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                      {pet.petName || pet.name}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <DetailRow icon={<Hash className="h-4 w-4 text-emerald-600" />} label="Breed" value={pet.breed} />
                      <DetailRow icon={<Calendar className="h-4 w-4 text-emerald-600" />} label="Age" value={pet.age} />
                      <DetailRow icon={<User className="h-4 w-4 text-emerald-600" />} label="Sex" value={pet.sex} />
                      <DetailRow icon={<Scale className="h-4 w-4 text-emerald-600" />} label="Weight" value={pet.weight} />
                      {pet?.ownerId?.name && (
                        <DetailRow icon={<User className="h-4 w-4 text-emerald-600" />} label="Treated By" value={pet.ownerId.name} />
                      )}
                    </div>

                    {/* Action buttons (duplicated on top for convenience) */}
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/medical-records/${pet._id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-white text-sm font-medium shadow-sm hover:bg-emerald-800 transition"
                      >
                        <Stethoscope className="h-4 w-4" />
                        View Medical History
                      </Link>
                      <Link
                        to={`/editVetPet/${pet._id}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                      >
                        <Pencil className="h-4 w-4" />
                        Edit Pet
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* Small presentational helper */
function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
        <div className="text-sm text-slate-900 truncate">{value || "-"}</div>
      </div>
    </div>
  );
}
