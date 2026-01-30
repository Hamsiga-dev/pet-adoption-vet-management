/* ---------- UI Primitives ---------- */

function Card({ children }) {
  return (
    <div className="h-full bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {children}
    </div>
  );
}

function CardImage({ src, alt, children }) {
  const placeholder =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'>
         <rect width='100%' height='100%' fill='#f1f5f9'/>
         <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
               font-family='sans-serif' font-size='14' fill='#94a3b8'>
           No image
         </text>
       </svg>`
    );

  return (
    <div className="relative">
      <img
        src={src || placeholder}
        alt={alt || "Pet image"}
        className="w-full h-48 object-cover bg-slate-100"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = placeholder;
        }}
      />
      <div className="absolute top-3 left-3 flex gap-2">{children}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const base =
    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border";
  const map = {
    Pending: "bg-amber-50 text-amber-800 border-amber-200",
    Approved: "bg-emerald-50 text-emerald-800 border-emerald-200",
    Rejected: "bg-rose-50 text-rose-800 border-rose-200",
  };
  const dot = {
    Pending: "bg-amber-500",
    Approved: "bg-emerald-500",
    Rejected: "bg-rose-500",
  };
  return (
    <span className={`${base} ${map[status]}`}>
      <span className={`h-2 w-2 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
}

function InfoChip({ label, value }) {
  return (
    <div className="bg-emerald-50 border border-emerald-100 rounded-md px-3 py-2">
      <p className="uppercase tracking-wide text-[11px] text-emerald-900/60">
        {label}
      </p>
      <p className="text-sm font-semibold text-emerald-900">{value}</p>
    </div>
  );
}

function Stat({ label, value, ring }) {
  return (
    <div
      className={`rounded-xl bg-white px-4 py-3 border border-emerald-100 ring-1 ${ring}`}
    >
      <p className="text-xs font-medium text-emerald-800/70">{label}</p>
      <p className="text-2xl font-extrabold text-emerald-900 mt-1">{value}</p>
    </div>
  );
}

function Tabs({ items, active, onChange }) {
  return (
    <div className="w-full sm:w-auto">
      <div className="flex rounded-xl border border-emerald-200 bg-white p-1 overflow-hidden">
        {items.map((it) => {
          const isActive = it === active;
          return (
            <button
              key={it}
              onClick={() => onChange(it)}
              className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-lg transition
                ${isActive
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-emerald-800 hover:bg-emerald-50"
                }`}
            >
              {it}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Empty() {
  return (
    <div className="bg-white border border-emerald-100 rounded-2xl p-12 text-center shadow-sm">
      <svg
        className="w-16 h-16 mx-auto text-emerald-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 className="mt-4 text-lg font-semibold text-emerald-900">
        No requests found
      </h3>
      <p className="text-emerald-800/80">Try switching tabs or adjusting your search.</p>
    </div>
  );
}

/* icons */
function PenIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  );
}
function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"
      />
    </svg>
  );
}
function DocIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../config/api"; 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Utility function to format the date
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(); // Format date to just show day/month/year
};

export default function ManageAdoptions() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("adoptionDateDesc");

  // Fetch adoption requests on load
  useEffect(() => {
    const fetchAdoptionRequests = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("You need to be logged in to view your requests.");
          return;
        }

        const response = await api.get("/adoptions/myRequests", {
          headers: {
            Authorization: `Bearer ${token}`, // Include the token in the Authorization header
          },
        });

        setRequests(response.data);  // Set the fetched data
      } catch (err) {
        setError("Error fetching adoption requests.");
        console.error(err);
      }
    };

    fetchAdoptionRequests();
  }, []);

  // Filter and sort logic (safe for missing pet)
  const filteredRequests = (requests || [])
    .filter((r) => {
      const q = search.trim().toLowerCase();

      // Filter by tab (status)
      const byTab = activeTab === "All" || r.status === activeTab;

      // Filter by search query (pet name, breed, adopter name, ID)
      const bySearch =
        !q ||
        (r.pet?.petName && r.pet.petName.toLowerCase().includes(q)) ||
        (r.pet?.breed && r.pet.breed.toLowerCase().includes(q)) ||
        (r.pet?.age && r.pet.age.toLowerCase().includes(q)) ||
        (r.id && r.id.toLowerCase().includes(q)) ||
        (r.adopter?.name && r.adopter.name.toLowerCase().includes(q));

      return byTab && bySearch;
    })
    .sort((a, b) => {
      const toDate = (s) => new Date(s).getTime();
      switch (sortKey) {
        case "adoptionDateAsc":
          return toDate(a.createdAt) - toDate(b.createdAt);
        case "adoptionDateDesc":
          return toDate(b.createdAt) - toDate(a.createdAt);
        case "updatedAsc":
          return toDate(a.updatedAt) - toDate(b.updatedAt);
        case "updatedDesc":
          return toDate(b.updatedAt) - toDate(a.updatedAt);
        default:
          return 0;
      }
    });

  const goEdit = (id) => navigate(`/adoptions/edit/${id}`);
  const goCert = (id) => navigate(`/adoptions/certificate/${id}`);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this pending request?")) {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("You need to be logged in to delete requests.");
          return;
        }

        await api.delete(`/adoptions/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setRequests((prev) => prev.filter((r) => r._id !== id));
      } catch (err) {
        setError("Error deleting adoption request.");
        console.error(err);
      }
    }
  };

  // Statistics calculation
  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "Pending").length,
    approved: requests.filter((r) => r.status === "Approved").length,
    rejected: requests.filter((r) => r.status === "Rejected").length,
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-6">
          <div className="rounded-2xl border border-emerald-100 bg-white shadow-sm">
            <div className="p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-emerald-900">
                My Adoption Requests
              </h1>
              <p className="text-emerald-700/80 mt-2">
                Continue edits, track approvals, and access certificates.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <Stat label="Total" value={stats.total} ring="ring-emerald-200" />
                <Stat label="Pending" value={stats.pending} ring="ring-amber-200" />
                <Stat label="Approved" value={stats.approved} ring="ring-emerald-300" />
                <Stat label="Rejected" value={stats.rejected} ring="ring-rose-200" />
              </div>
            </div>

            <div className="border-t border-emerald-100 bg-emerald-50/40">
              <div className="p-4 md:p-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                <Tabs
                  items={["All", "Pending", "Approved", "Rejected"]}
                  active={activeTab}
                  onChange={setActiveTab}
                />

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                  <div className="relative">
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by pet, type, ID, shelter…"
                      className="w-full sm:w-72 pl-10 pr-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <select
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value)}
                    className="px-3 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="adoptionDateDesc">Adoption date ↓</option>
                    <option value="adoptionDateAsc">Adoption date ↑</option>
                    <option value="updatedDesc">Last updated ↓</option>
                    <option value="updatedAsc">Last updated ↑</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-14">
          {filteredRequests.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRequests.map((req) => {
                const id = req._id;
                const pet = req.pet;
                const missing = !pet;

                return (
                  <Card key={id}>
                    <CardImage src={pet?.image} alt={pet?.petName}>
                      <StatusBadge status={req.status} />
                      {missing && (
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border bg-rose-50 text-rose-800 border-rose-200">
                          Pet deleted
                        </span>
                      )}
                    </CardImage>

                    <div className="p-5 flex flex-col gap-3 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate text-lg font-bold text-emerald-900">
                            {missing ? "Pet not found / deleted" : (pet?.petName || "—")}
                          </h3>
                          <p className="text-sm text-emerald-800/70">
                            {missing ? "This request references a pet that no longer exists." : (pet?.breed || "—")}
                          </p>
                          {!missing && (
                            <p className="text-sm text-emerald-800/70">
                              Gender: <span className="font-medium">{pet?.sex || "—"}</span>
                            </p>
                          )}
                        </div>
                        {/* <button
                          onClick={() => navigator.clipboard?.writeText(id)}
                          className="shrink-0 text-[11px] font-mono text-emerald-700/70 px-2 py-1 border border-emerald-200 rounded-md hover:bg-emerald-50"
                          title="Copy Request ID"
                        >
                          {id}
                        </button> */}
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <InfoChip label="Requested Date" value={formatDate(req.createdAt)} />
                        <InfoChip label="Last Updated" value={formatDate(req.updatedAt)} />
                      </div>

                      <div className="mt-auto flex gap-2 pt-1">
                        {missing ? (
                          req.status === "Pending" ? (
                            <button
                              onClick={() => handleDelete(id)}
                              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400"
                              title="Delete this request"
                            >
                              <TrashIcon />
                              Delete Request
                            </button>
                          ) : (
                            <div className="w-full text-center text-xs text-emerald-900/60 py-2 border border-dashed border-emerald-200 rounded-lg">
                              No actions available
                            </div>
                          )
                        ) : (
                          <>
                            {req.status === "Pending" && (
                              <>
                                <button
                                  onClick={() => goEdit(id)}
                                  className="w-1/2 inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-sky-200 text-sky-700 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
                                  title="Edit your request"
                                >
                                  <PenIcon />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(id)}
                                  className="w-1/2 inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400"
                                  title="Delete pending request"
                                >
                                  <TrashIcon />
                                  Delete
                                </button>
                              </>
                            )}

                            {req.status === "Approved" && (
                              <button
                                onClick={() => goCert(id)}
                                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg border border-emerald-300 text-emerald-800 hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                                title="Go to certificate page"
                              >
                                <DocIcon />
                                View Certificate
                              </button>
                            )}

                            {req.status === "Rejected" && (
                              <div className="w-full text-center text-xs text-emerald-900/60 py-2 border border-dashed border-emerald-200 rounded-lg">
                                No actions available
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Empty />
          )}
        </section>
      </div>

      <Footer />
    </>
  );
}
