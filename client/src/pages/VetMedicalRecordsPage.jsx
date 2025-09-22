import { useMemo, useState, useEffect } from "react";
import { Search, PlusCircle, Eye, Stethoscope, Trash2, X, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { createPortal } from "react-dom";
import api from "../config/api";

export default function VetMedicalRecordsPage() {
  const { vetId } = useParams();

  const [query, setQuery] = useState("");
  const [vetRecords, setVetRecords] = useState([]);
  const [vetDetails, setVetDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Always call useEffect in the same order
  useEffect(() => {
    const fetchVetRecords = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");

        // Fetch user data with token in the Authorization header
        const userResponse = await api.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setVetDetails(userResponse.data);

        const response = await api.get(`/medicalReports/vet/${vetId}`);
        setVetRecords(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching vet medical records:", error);
        setLoading(false);
      }
    };

    fetchVetRecords();
  }, [vetId]);

  // Robust search: multi-term across recordId, petId, pet name, visit type
  const filtered = useMemo(() => {
    const tokens = normalize(query).split(/[\s,]+/).filter(Boolean);
    if (tokens.length === 0) return vetRecords;
    return vetRecords.filter((r) => {
      const hay = normalize(`${r._id} ${r.pet._id} ${r.pet.petName} ${r.visitType}`);
      return tokens.every((t) => hay.includes(t));
    });
  }, [vetRecords, query]);

  useEffect(() => {
    const t = location.state?.toast;
    if (t?.message) {
      setToast(t);
      navigate(".", { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-16 h-16 border-8 border-t-8 border-transparent border-solid rounded-full animate-spin border-t-green-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh sm:min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        <section className="py-10 md:py-12">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
            {/* Header / Actions */}
            <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Medical Records</h1>
                <p className="mt-1 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Stethoscope className="h-4 w-4 text-emerald-600" />
                    <span className="font-medium text-slate-800">{vetDetails.name}</span>
                  </span>{" "}
                  • Manage reports here
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative hidden sm:block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    type="search"
                    placeholder="Search record/pet ObjectId, pet name, visit type…"
                    className="h-10 w-[24rem] rounded-full border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                    aria-label="Search medical records"
                  />
                </div>

                <a
                  href={"/medical-records/new"}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add New Record
                </a>
              </div>

              {/* Mobile search */}
              <div className="relative sm:hidden">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Search records…"
                  className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                  aria-label="Search medical records"
                />
              </div>
            </div>

            {/* Table card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <span className="text-sm text-slate-700">
                  {filtered.length} record{filtered.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full table-fixed text-left min-w-[690px]">
                  <colgroup>
                    <col className="w-[12rem]" /> 
                    <col className="w-[8.5rem]" /> 
                    <col className="w-[14rem]" /> 
                    <col className="w-[12rem]" /> 
                    <col className="w-[7.5rem]" /> 
                  </colgroup>

                  <thead className="bg-emerald-50/60">
                    <tr className="text-xs uppercase tracking-wide text-slate-700">
                      <Th>Record ID</Th>
                      <Th>Date</Th>
                      <Th>Pet</Th>
                      <Th>Visit Type</Th>
                      <Th className="text-right">Actions</Th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((r) => (
                      <tr key={r._id} className="text-sm text-slate-800">
                        <Td title={r._id} aria-label={`Record ID ${r._id}`}>
                          <span className="font-mono leading-none text-slate-900">
                            {shortId(r._id)}
                          </span>
                        </Td>

                        <Td>
                          <span className="font-mono tabular-nums">
                            {formatDate(r.visitDate)}
                          </span>
                        </Td>

                        <Td>
                          <div className="flex items-center gap-3">
                            <img
                              src={r.pet.image}
                              alt={r.pet.petName}
                              className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-emerald-100"
                            />
                            <div className="min-w-0">
                              <div className="truncate font-medium leading-tight">
                                {r.pet.petName}
                              </div>
                              <div
                                className="truncate font-mono text-xs text-slate-500 leading-tight"
                                title={r.pet._id}
                                aria-label={`Pet ID ${r.pet._id}`}
                              >
                                #{shortId(r.pet._id)}
                              </div>
                            </div>
                          </div>
                        </Td>

                        <Td>
                          <span
                            className="block truncate rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-center text-xs font-medium text-emerald-700"
                            title={r.visitType}
                          >
                            {r.visitType}
                          </span>
                        </Td>

                        <Td className="text-right">
                          <a
                            href={`/medical-records/view/${r._id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
                            aria-label={`View record ${r._id}`}
                            title={`View record ${r._id}`}
                          >
                            <Eye className="h-4 w-4" />
                            View
                          </a>
                        </Td>
                      </tr>
                    ))}

                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-sm text-slate-500">
                          No records found. Clear search or{" "}
                          <a
                            href="/medical-records/new"
                            className="font-medium text-emerald-700 underline-offset-2 hover:underline"
                          >
                            add a new record
                          </a>
                          .
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Use <span className="font-mono">View</span> to open the detailed record page.
            </p>
          </div>
        </section>
      </main>

      {toast?.message && (
        <ToastPortal
          type={toast.type || "success"} // "success" for create, "delete" for deletions
          message={toast.message}
          recordId={toast.recordId}
          petName={toast.petName}
          onClose={() => setToast(null)}
        />
      )}
      <Footer />
    </div>
  );
}


/* ---------- UI helpers ---------- */

function Th({ children, className = "" }) {
  return (
    <th className={`px-4 py-3 font-semibold ${className}`}>
      <span className="inline-flex items-center gap-1">{children}</span>
    </th>
  );
}

function Td({ children, className = "" }) {
  return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function shortId(id, start = 6, end = 4) {
  if (!id) return "";
  if (id.length <= start + end) return id;
  return `${id.slice(0, start)}…${id.slice(-end)}`;
}

function normalize(s = "") {
  return s
    .toString()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/* ---------- Center-bottom Toast (Portal with variants) ---------- */
function ToastPortal({
  type = "success", // "success" | "delete"
  message,
  recordId,
  petName,
  onClose,
  duration = 2600,
}) {
  const [progress, setProgress] = useState(100);
  const [open, setOpen] = useState(false);

  // colors/icons by type
  const variants = {
    success: {
      border: "border-emerald-200",
      ring: "ring-emerald-100",
      chipBg: "bg-emerald-50",
      chipText: "text-emerald-600",
      chipRing: "ring-emerald-100",
      bar: "bg-emerald-500",
      icon: <CheckCircle2 className="h-5 w-5" />,
      closeHover: "hover:text-emerald-700 hover:bg-emerald-50",
    },
    delete: {
      border: "border-red-200",
      ring: "ring-red-100",
      chipBg: "bg-red-50",
      chipText: "text-red-600",
      chipRing: "ring-red-100",
      bar: "bg-red-500",
      icon: <Trash2 className="h-5 w-5" />,
      closeHover: "hover:text-red-600 hover:bg-red-50",
    },
  };
  const v = variants[type] || variants.success;

  useEffect(() => {
    let raf;
    const tick = () => setProgress(0);
    // Allow initial paint then animate
    raf = requestAnimationFrame(() => {
      setOpen(true);
      requestAnimationFrame(tick);
    });

    const tHide = setTimeout(() => setOpen(false), duration);
    const tClose = setTimeout(onClose, duration + 220);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tHide);
      clearTimeout(tClose);
    };
  }, [duration, onClose]);

  return createPortal(
    <div className="fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4">
      <div
        className={`relative w-full max-w-md rounded-xl border ${v.border} bg-white/95 backdrop-blur shadow-xl ring-1 ${v.ring} transition-all
          ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${v.chipBg} ${v.chipText} ring-1 ${v.chipRing}`}>
            {v.icon}
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">{message}</div>
            {(recordId || petName) && (
              <div className="text-xs text-slate-600 truncate">
                {petName ? `${petName} • ` : ""}
                {recordId ? `ID ${shortId(recordId)}` : ""}
              </div>
            )}
          </div>
          <button
            onClick={() => {
              setOpen(false);
              setTimeout(onClose, 180);
            }}
            className={`ml-auto rounded-full p-1.5 text-slate-400 ${v.closeHover}`}
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}


