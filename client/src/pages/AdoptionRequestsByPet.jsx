import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";
import {
  ArrowLeft,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  ShieldAlert,
  PawPrint,
} from "lucide-react";

export default function AdoptionRequestsByPet() {
  const { petId } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState(null);
  const [rows, setRows] = useState([]); // requests array
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const run = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setErr("You must be logged in to view adoption requests.");
          setLoading(false);
          return;
        }

        // Optionally fetch pet (to show name/header)
        const [{ data: petData }, { data: reqRes }] = await Promise.all([
          api.get(`/adoptPets/${petId}`, { headers: { Authorization: `Bearer ${token}` } }),
          api.get(`/adoptions/pet/${petId}`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setPet(petData);
        // Backend returns { message, count, requests: [] }
        setRows(reqRes?.requests || []);
      } catch (e) {
        // Friendly error messages
        const code = e?.response?.status;
        if (code === 403) setErr("You don’t have permission to view requests for this pet.");
        else if (code === 404) setErr("No adoption requests found for this pet.");
        else if (code === 400) setErr("Invalid pet ID.");
        else setErr("Failed to load adoption requests.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [petId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const byStatus = statusFilter === "All" || r.status === statusFilter;
      const bySearch =
        !q ||
        r._id?.toLowerCase().includes(q) ||
        r?.adopter?.name?.toLowerCase().includes(q) ||
        r?.adopter?.email?.toLowerCase().includes(q) ||
        r?.adopter?.phone?.toLowerCase?.().includes(q);
      return byStatus && bySearch;
    });
  }, [rows, search, statusFilter]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <div className="flex items-center gap-3 text-emerald-700">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin" />
          <span className="font-medium text-lg">Loading adoption requests…</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              onClick={() => navigate(`/adoptPet/${petId}`)}
              className="inline-flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-emerald-700 font-medium hover:bg-emerald-50 transition-colors self-start"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Pet
            </button>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-emerald-700">
                <PawPrint className="w-5 h-5" />
                <span className="font-semibold">
                  {pet?.petName ? `Requests for ${pet.petName}` : "Adoption Requests"}
                </span>
              </div>
            </div>
          </div>

          {/* Error / Empty banners */}
          {err ? (
            <div className="bg-white rounded-2xl shadow-sm border border-rose-200 p-6 text-center">
              <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-rose-600" />
              </div>
              <p className="text-rose-700 font-medium">{err}</p>
              {err.includes("permission") && (
                <p className="mt-2 text-sm text-rose-600/80">
                  Only shelter staff, admins, or the pet owner can view these requests.
                </p>
              )}
            </div>
          ) : (
            <>
              {/* Controls */}
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-4 mb-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="relative w-full md:w-1/2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by ID, adopter name, email, phone"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="All">All</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-emerald-800 text-white">
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Request ID</th>
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Adopter</th>
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Contact</th>
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Status</th>
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Requested</th>
                      <th className="text-left font-semibold px-5 py-3 border-b border-emerald-100">Updated</th>
                      <th className="text-right font-semibold px-5 py-3 border-b border-emerald-100">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-8 text-center text-emerald-800">
                          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50">
                            <ShieldAlert className="w-4 h-4 text-emerald-600" />
                            <span>No matching requests.</span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filtered.map((r) => (
                        <tr key={r._id} className="hover:bg-emerald-50/40">
                          <td className="px-5 py-3 border-b border-emerald-50 font-mono text-xs text-emerald-800">
                            {r._id}
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50">
                            <div className="flex flex-col">
                              <span className="font-medium text-emerald-900">{r?.adopter?.name || "-"}</span>
                              <span className="text-emerald-800/70">{r?.adopter?._id}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50">
                            <div className="flex flex-col">
                              <span className="text-emerald-900">{r?.adopter?.email || "-"}</span>
                              <span className="text-emerald-800/70">{r?.adopterPhone || "—"}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50">
                            <span
                              className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold border
                              ${
                                r.status === "Approved"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                  : r.status === "Rejected"
                                  ? "bg-rose-50 text-rose-800 border-rose-200"
                                  : "bg-amber-50 text-amber-800 border-amber-200"
                              }`}
                            >
                              <span
                                className={`h-2 w-2 rounded-full
                                ${
                                  r.status === "Approved"
                                    ? "bg-emerald-500"
                                    : r.status === "Rejected"
                                    ? "bg-rose-500"
                                    : "bg-amber-500"
                                }`}
                              />
                              {r.status}
                            </span>
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50">
                            {new Date(r.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50">
                            {new Date(r.updatedAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-3 border-b border-emerald-50 text-right">
                            <Link
                              to={`/adoptions/view/${r._id}`}
                              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                              title="View adoption request"
                            >
                              <FileText className="w-4 h-4" />
                              View
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
