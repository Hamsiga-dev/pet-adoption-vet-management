// import { useEffect, useMemo, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Pencil,
//   Trash2,
//   CalendarDays,
//   Stethoscope,
//   PawPrint,
//   FileText,
//   Syringe,
//   Activity,
//   Beaker,
// } from "lucide-react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// /**
//  * MedicalRecordView.jsx
//  * - Shows details for a single medical record (visit)
//  * - Delete -> navigates to list with deletion toast (center-bottom)
//  */

// const LIST_ROUTE = "/medical-records"; // your list page route

// export default function MedicalRecordView() {
//   const { recordId } = useParams();
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);
//   const [deleting, setDeleting] = useState(false);
//   const [record, setRecord] = useState(null);
//   const [error, setError] = useState("");

//   // Fetch (replace with real API)
//   useEffect(() => {
//     let ignore = false;
//     async function load() {
//       setLoading(true);
//       setError("");
//       try {
//         const data = await mockFetchRecord(recordId);
//         if (!ignore) setRecord(data);
//       } catch {
//         if (!ignore) setError("Record not found or failed to load.");
//       } finally {
//         if (!ignore) setLoading(false);
//       }
//     }
//     load();
//     return () => (ignore = true);
//   }, [recordId]);

//   const meta = useMemo(() => {
//     if (!record) return null;
//     return {
//       date: formatDateTime(record.visitDate),
//       petShortId: shortId(record.pet?.id),
//       recordShortId: shortId(record.id),
//     };
//   }, [record]);

//   async function onDelete() {
//     if (!record) return;
//     if (!window.confirm("Delete this medical record permanently?")) return;

//     try {
//       setDeleting(true);
//       await mockDeleteRecord(record.id); // replace with real DELETE
//       navigate(LIST_ROUTE, {
//         replace: true,
//         state: {
//           toast: {
//             type: "delete",
//             message: "Medical record deleted",
//             recordId: record.id,
//             petName: record.pet?.name,
//           },
//         },
//       });
//     } catch {
//       setDeleting(false);
//       alert("Failed to delete record. Please try again.");
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
//         <Navbar />
//         <main className="flex-1">
//           <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 py-10">
//             <div className="h-10 w-40 rounded-lg bg-slate-100 animate-pulse mb-6" />
//             <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//               <div className="h-6 w-64 bg-slate-100 rounded mb-4 animate-pulse" />
//               <div className="h-32 w-full bg-slate-100 rounded animate-pulse" />
//             </div>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     );
//   }

//   if (error || !record) {
//     return (
//       <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
//         <Navbar />
//         <main className="flex-1">
//           <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 py-10">
//             <button
//               onClick={() => navigate(LIST_ROUTE)}
//               className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
//             >
//               <ArrowLeft className="h-4 w-4" /> Back
//             </button>
//             <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//               <p className="text-slate-700">{error || "Record not found."}</p>
//             </div>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-dvh sm:min-h-screen flex flex-col bg-slate-50">
//       <Navbar />

//       <main className="flex-1">
//         <section className="py-8 md:py-10">
//           <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
//             {/* Back + Actions */}
//             <div className="mb-4 flex items-center justify-between gap-3">
//               <button
//                 onClick={() => navigate(LIST_ROUTE)}
//                 className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
//               >
//                 <ArrowLeft className="h-4 w-4" /> Back
//               </button>

//               <div className="flex items-center gap-2">
//                 <a
//                   href={`/medical-records/edit/${record.id}`}
//                   className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
//                 >
//                   <Pencil className="h-4 w-4" />
//                   Edit
//                 </a>
//                 <button
//                   onClick={onDelete}
//                   disabled={deleting}
//                   className="inline-flex h-10 items-center gap-2 rounded-full bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
//                 >
//                   <Trash2 className="h-4 w-4" />
//                   {deleting ? "Deleting..." : "Delete"}
//                 </button>
//               </div>
//             </div>

//             {/* Header Card */}
//             <div className="rounded-2xl border border-emerald-600 bg-white shadow-sm overflow-hidden">
//               <div className="h-2 w-full bg-gradient-to-r from-emerald-600/80 via-emerald-500/70 to-teal-500/70" />
//               <div className="p-6">
//                 <div className="flex flex-col md:flex-row md:items-center gap-5">
//                   <img
//                     src={record.pet.image}
//                     alt={record.pet.name}
//                     className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-300/60"
//                   />
//                   <div className="min-w-0">
//                     <div className="flex items-center gap-2">
//                       <PawPrint className="h-5 w-5 text-emerald-700" />
//                       <h1 className="text-2xl font-bold text-slate-900 truncate">
//                         {record.pet.name}
//                       </h1>
//                     </div>
//                     <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
//                       <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700">
//                         <CalendarDays className="h-4 w-4" />
//                         {meta.date}
//                       </span>
//                       <span
//                         className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono"
//                         title={record.id}
//                       >
//                         Record: {meta.recordShortId}
//                       </span>
//                       <span
//                         className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono"
//                         title={record.pet.id}
//                       >
//                         Pet: {meta.petShortId}
//                       </span>
//                       <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700">
//                         <Stethoscope className="h-4 w-4" />
//                         {record.visitType}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Content grid */}
//             <div className="mt-6 grid gap-6 lg:grid-cols-12">
//               {/* Left column */}
//               <div className="lg:col-span-7 space-y-6">
//                 <Card title="Diagnosis & Notes" icon={<FileText className="h-4 w-4" />}>
//                   <DetailRow label="Primary diagnosis" value={record.diagnosis?.primary} />
//                   <DetailRow label="Secondary issues" value={listOrDash(record.diagnosis?.secondary)} />
//                   <DetailRow label="Clinical notes" value={record.notes} multiline />
//                 </Card>

//                 <Card title="Prescriptions" icon={<Syringe className="h-4 w-4" />}>
//                   {record.prescriptions?.length ? (
//                     <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
//                       {record.prescriptions.map((p, i) => (
//                         <li key={i}>
//                           <span className="font-medium">{p.drug}</span>{" "}
//                           <span className="text-slate-600">
//                             {p.dose} • {p.frequency} • {p.duration}
//                           </span>
//                         </li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p className="text-sm text-slate-600">—</p>
//                   )}
//                 </Card>

//                 <Card title="Lab Results" icon={<Beaker className="h-4 w-4" />}>
//                   {record.labs?.length ? (
//                     <div className="overflow-x-auto">
//                       <table className="min-w-[520px] w-full text-sm">
//                         <thead className="text-slate-600">
//                           <tr>
//                             <th className="px-2 py-2 text-left font-semibold">Test</th>
//                             <th className="px-2 py-2 text-left font-semibold">Result</th>
//                             <th className="px-2 py-2 text-left font-semibold">Reference</th>
//                           </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-100">
//                           {record.labs.map((l, i) => (
//                             <tr key={i}>
//                               <td className="px-2 py-2">{l.name}</td>
//                               <td className="px-2 py-2">{l.value}</td>
//                               <td className="px-2 py-2 text-slate-600">{l.range || "—"}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   ) : (
//                     <p className="text-sm text-slate-600">—</p>
//                   )}
//                 </Card>
//               </div>

//               {/* Right column */}
//               <div className="lg:col-span-5 space-y-6">
//                 <Card title="Vitals" icon={<Activity className="h-4 w-4" />}>
//                   <DetailGrid
//                     items={[
//                       ["Weight", record.vitals?.weight || "—"],
//                       ["Temp", record.vitals?.temperature || "—"],
//                       ["Heart rate", record.vitals?.heartRate || "—"],
//                       ["Resp. rate", record.vitals?.respRate || "—"],
//                       ["BCS", record.vitals?.bcs || "—"],
//                     ]}
//                   />
//                 </Card>

//                 <Card title="Follow-up" icon={<CalendarDays className="h-4 w-4" />}>
//                   <DetailRow label="Next visit" value={record.followUp?.date ? formatDate(record.followUp.date) : "—"} />
//                   <DetailRow label="Instructions" value={record.followUp?.notes || "—"} multiline />
//                 </Card>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  CalendarDays,
  Stethoscope,
  PawPrint,
  FileText,
  Syringe,
  Activity,
  Beaker,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";  // Assuming api is set up with axios

const LIST_ROUTE = "/medical-records"; // your list page route

export default function MedicalRecordView() {
  const { recordId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [record, setRecord] = useState(null);
  const [pet, setPet] = useState(null);
  const [error, setError] = useState("");

  // Fetch Medical Report and Pet details
  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        // Fetch medical report by recordId
        const recordResponse = await api.get(`/medicalReports/${recordId}`);
        if (!ignore) {
          setRecord(recordResponse.data);
          // Fetch pet details by petId in the medical record
          const petResponse = await api.get(`/vetPets/${recordResponse.data.pet._id}`);
          setPet(petResponse.data);
        }
      } catch (error) {
        if (!ignore) setError("Record not found or failed to load.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => (ignore = true);
  }, [recordId]);

  const meta = useMemo(() => {
    if (!record) return null;
    return {
      date: formatDateTime(record.visitDate),
      petShortId: shortId(record.pet?._id),
      recordShortId: shortId(record._id),
    };
  }, [record]);

  async function onDelete() {
    if (!record) return;

    // Ask for user confirmation before deleting
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this medical record?"
    );
    if (!confirmDelete) return;

    try {
      setDeleting(true);

      // Send DELETE request to backend
      const response = await api.delete(`/medicalReports/${record._id}`);

      // Optional: check response status
      if (response.status === 200) {
        // Navigate back to the list page with a toast message
        navigate(`/medical-records/${record.vetDoctor._id}`, {
          replace: true,
          state: {
            toast: {
              type: "delete",
              message: `Medical record for ${record.pet?.petName} deleted successfully.`,
              recordId: record._id,
              petName: record.pet?.petName,
            },
          },
        });
      } else {
        throw new Error("Delete failed");
      }
    } catch (error) {
      console.error("Error deleting record:", error);
      alert("Failed to delete the medical record. Please try again.");
      setDeleting(false); // Reset deleting state
    }
  }


  if (loading) {
    return (
      <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 py-10">
            <div className="h-10 w-40 rounded-lg bg-slate-100 animate-pulse mb-6" />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="h-6 w-64 bg-slate-100 rounded mb-4 animate-pulse" />
              <div className="h-32 w-full bg-slate-100 rounded animate-pulse" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 py-10">
            <button
              onClick={() => navigate(LIST_ROUTE)}
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-700">{error || "Record not found."}</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-dvh sm:min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <section className="py-8 md:py-10">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
            {/* Back + Actions */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <button
                onClick={() => navigate(`/medical-records/${record.vetDoctor._id}`)}
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={`/medical-records/edit/${record._id}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </a>
                <button
                  onClick={onDelete}
                  disabled={deleting}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" />
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>

            {/* Header Card */}
            <div className="rounded-2xl border border-emerald-600 bg-white shadow-sm overflow-hidden">
              <div className="h-2 w-full bg-gradient-to-r from-emerald-600/80 via-emerald-500/70 to-teal-500/70" />
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-5">
                  <img
                    src={pet.image} // Use the pet details fetched from the backend
                    alt={pet.petName}
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-300/60"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <PawPrint className="h-5 w-5 text-emerald-700" />
                      <h1 className="text-2xl font-bold text-slate-900 truncate">
                        {pet.petName} {/* Use pet name */}
                      </h1>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700">
                        <CalendarDays className="h-4 w-4" />
                        {meta.date}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono"
                        title={record._id}
                      >
                        Record: {meta.recordShortId}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono"
                        title={pet._id}
                      >
                        Pet: {meta.petShortId}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700">
                        <Stethoscope className="h-4 w-4" />
                        {record.visitType}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content grid */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Left column */}
              <div className="lg:col-span-7 space-y-6">
                <Card title="Diagnosis & Notes" icon={<FileText className="h-4 w-4" />}>
                  <DetailRow label="Primary diagnosis" value={record.diagnosis?.primary} />
                  <DetailRow label="Secondary issues" value={listOrDash(record.diagnosis?.secondary)} />
                  <DetailRow label="Clinical notes" value={record.notes} multiline />
                </Card>

                <Card title="Prescriptions" icon={<Syringe className="h-4 w-4" />}>
                  {record.prescriptions?.length ? (
                    <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                      {record.prescriptions.map((p, i) => (
                        <li key={i}>
                          <span className="font-medium">{p.drug}</span>{" "}
                          <span className="text-slate-600">
                            {p.dose} • {p.frequency} • {p.duration}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-600">—</p>
                  )}
                </Card>

                <Card title="Lab Results" icon={<Beaker className="h-4 w-4" />}>
                  {record.labs?.length ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-[520px] w-full text-sm">
                        <thead className="text-slate-600">
                          <tr>
                            <th className="px-2 py-2 text-left font-semibold">Test</th>
                            <th className="px-2 py-2 text-left font-semibold">Result</th>
                            <th className="px-2 py-2 text-left font-semibold">Reference</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {record.labs.map((l, i) => (
                            <tr key={i}>
                              <td className="px-2 py-2">{l.name}</td>
                              <td className="px-2 py-2">{l.value}</td>
                              <td className="px-2 py-2 text-slate-600">{l.range || "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-600">—</p>
                  )}
                </Card>
              </div>

              {/* Right column */}
              <div className="lg:col-span-5 space-y-6">
                <Card title="Vitals" icon={<Activity className="h-4 w-4" />}>
                  <DetailGrid
                    items={[
                      ["Weight", record.vitals?.weight || "—"],
                      ["Temp", record.vitals?.temperature || "—"],
                      ["Heart rate", record.vitals?.heartRate || "—"],
                      ["Resp. rate", record.vitals?.respRate || "—"],
                      ["BCS", record.vitals?.bcs || "—"],
                    ]}
                  />
                </Card>

                <Card title="Follow-up" icon={<CalendarDays className="h-4 w-4" />}>
                  <DetailRow label="Next visit" value={record.followUp?.date ? formatDate(record.followUp.date) : "—"} />
                  <DetailRow label="Instructions" value={record.followUp?.notes || "—"} multiline />
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ----------------- Reusable UI ----------------- */

// Rest of the code...


/* ----------------- Reusable UI ----------------- */

function Card({ title, icon, children }) {
  return (
    <div className="rounded-2xl border border-emerald-500 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 ring-1 ring-emerald-100 text-emerald-700">
          {icon}
        </span>
        <h3 className="text-sm font-semibold text-emerald-700">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function DetailRow({ label, value, multiline = false }) {
  return (
    <div className="py-2">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      {multiline ? (
        <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">{value || "—"}</p>
      ) : (
        <div className="mt-0.5 text-sm text-slate-800">{value || "—"}</div>
      )}
    </div>
  );
}

function DetailGrid({ items = [] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{k}</dt>
          <dd className="text-slate-800">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* --------------- Utils / mock data --------------- */

function shortId(id, start = 6, end = 4) {
  if (!id) return "";
  if (id.length <= start + end) return id;
  return `${id.slice(0, start)}…${id.slice(-end)}`;
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}
function formatDateTime(d) {
  const dt = new Date(d);
  return dt.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function listOrDash(arr) {
  if (!arr || !arr.length) return "—";
  return arr.join(", ");
}

// ---- Mock API (replace with real fetch/DELETE) ----
async function mockFetchRecord(id) {
  await sleep(300);
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
  return {
    id,
    visitDate: "2025-09-02T13:10:00Z",
    visitType: "Illness",
    pet: {
      id: "64f3a1cde8b7a9f51d2c0a55",
      name: "Buddy",
      image:
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=200&auto=format&fit=crop",
    },
    diagnosis: {
      primary: "Gastroenteritis",
      secondary: ["Dehydration (mild)"],
    },
    notes:
      "Owner reports vomiting and soft stool for 2 days. Appetite reduced. Gave subcutaneous fluids and antiemetic.",
    prescriptions: [
      { drug: "Maropitant", dose: "2 mg/kg", frequency: "SID", duration: "3 days" },
      { drug: "Metronidazole", dose: "10 mg/kg", frequency: "BID", duration: "5 days" },
    ],
    labs: [
      { name: "CBC", value: "WNL", range: "—" },
      { name: "Chemistry", value: "Mild electrolyte imbalance", range: "—" },
    ],
    vitals: {
      weight: "18.2 kg",
      temperature: "39.3 °C",
      heartRate: "110 bpm",
      respRate: "28 bpm",
      bcs: "5/9",
    },
    followUp: {
      date: "2025-09-09",
      notes: "Recheck hydration; adjust diet gradually.",
    },
  };
}
async function mockDeleteRecord(id) {
  await sleep(300);
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
  return { ok: true };
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
