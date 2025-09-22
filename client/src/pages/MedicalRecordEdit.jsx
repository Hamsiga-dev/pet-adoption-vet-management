// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// /**
//  * MedicalRecordEdit.jsx
//  * - Edit form for a medical record (visit)
//  * - Loads data (mock) -> pre-fills fields
//  * - On submit -> navigates back to /medical-records/:recordId
//  * - Spacing fixed: "Add" buttons sit in a header row under the legend
//  */

// export default function MedicalRecordEdit() {
//   const { recordId } = useParams();
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   // ----- Form state -----
//   const [visitDate, setVisitDate] = useState(""); // datetime-local
//   const [visitType, setVisitType] = useState("");
//   const [primaryDx, setPrimaryDx] = useState("");
//   const [secondaryDx, setSecondaryDx] = useState(""); // comma-separated
//   const [notes, setNotes] = useState("");

//   const [prescriptions, setPrescriptions] = useState([
//     { drug: "", dose: "", frequency: "", duration: "" },
//   ]);

//   const [labs, setLabs] = useState([{ name: "", value: "", range: "" }]);

//   const [vitals, setVitals] = useState({
//     weight: "",
//     temperature: "",
//     heartRate: "",
//     respRate: "",
//     bcs: "",
//   });

//   const [followUp, setFollowUp] = useState({
//     date: "", // date
//     notes: "",
//   });

//   // ----- Load existing record (mock) -----
//   useEffect(() => {
//     let ignore = false;
//     async function load() {
//       setLoading(true);
//       setError("");
//       try {
//         const data = await mockFetchRecord(recordId);
//         if (ignore) return;

//         // Prefill
//         setVisitDate(toLocalDatetimeValue(data.visitDate));
//         setVisitType(data.visitType || "");
//         setPrimaryDx(data.diagnosis?.primary || "");
//         setSecondaryDx((data.diagnosis?.secondary || []).join(", "));
//         setNotes(data.notes || "");

//         setPrescriptions(
//           data.prescriptions?.length
//             ? data.prescriptions
//             : [{ drug: "", dose: "", frequency: "", duration: "" }]
//         );

//         setLabs(
//           data.labs?.length ? data.labs : [{ name: "", value: "", range: "" }]
//         );

//         setVitals({
//           weight: data.vitals?.weight || "",
//           temperature: data.vitals?.temperature || "",
//           heartRate: data.vitals?.heartRate || "",
//           respRate: data.vitals?.respRate || "",
//           bcs: data.vitals?.bcs || "",
//         });

//         setFollowUp({
//           date: data.followUp?.date || "",
//           notes: data.followUp?.notes || "",
//         });
//       } catch (e) {
//         if (!ignore) setError("Failed to load the record.");
//       } finally {
//         if (!ignore) setLoading(false);
//       }
//     }
//     load();
//     return () => {
//       ignore = true;
//     };
//   }, [recordId]);

//   // ----- Handlers -----
//   function onChangeRx(i, key, val) {
//     setPrescriptions((prev) => {
//       const next = [...prev];
//       next[i] = { ...next[i], [key]: val };
//       return next;
//     });
//   }
//   function addRx() {
//     setPrescriptions((prev) => [
//       ...prev,
//       { drug: "", dose: "", frequency: "", duration: "" },
//     ]);
//   }
//   function removeRx(i) {
//     setPrescriptions((prev) =>
//       prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev
//     );
//   }

//   function onChangeLab(i, key, val) {
//     setLabs((prev) => {
//       const next = [...prev];
//       next[i] = { ...next[i], [key]: val };
//       return next;
//     });
//   }
//   function addLab() {
//     setLabs((prev) => [...prev, { name: "", value: "", range: "" }]);
//   }
//   function removeLab(i) {
//     setLabs((prev) =>
//       prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev
//     );
//   }

//   async function onSubmit(e) {
//     e.preventDefault();
//     setSaving(true);
//     setError("");

//     if (!visitDate || !visitType) {
//       setError("Visit date/time and visit type are required.");
//       setSaving(false);
//       return;
//     }

//     const payload = {
//       id: recordId,
//       visitDate: fromLocalDatetimeValue(visitDate), // back to ISO
//       visitType,
//       diagnosis: {
//         primary: primaryDx || "",
//         secondary: splitByComma(secondaryDx),
//       },
//       notes,
//       prescriptions: prescriptions.filter(
//         (p) => !!(p.drug || p.dose || p.frequency || p.duration)
//       ),
//       labs: labs.filter((l) => !!(l.name || l.value || l.range)),
//       vitals,
//       followUp: {
//         date: followUp.date || "",
//         notes: followUp.notes || "",
//       },
//     };

//     try {
//       await mockUpdateRecord(recordId, payload); // replace with real API
//       navigate(`/medical-records/view/${encodeURIComponent(recordId)}`, {
//         replace: true,
//       });
//     } catch (e) {
//       setError("Failed to save changes. Please try again.");
//       setSaving(false);
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
//         <Navbar />
//         <main className="flex-1">
//           <div className="mx-auto w-full max-w-4xl px-3 sm:px-4 py-10">
//             <div className="h-10 w-40 rounded-lg bg-slate-100 animate-pulse mb-6" />
//             <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//               <div className="h-6 w-64 bg-slate-100 rounded mb-4 animate-pulse" />
//               <div className="h-40 w-full bg-slate-100 rounded animate-pulse" />
//             </div>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     );
//   }

//   if (error && !saving && visitDate === "" && visitType === "") {
//     return (
//       <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
//         <Navbar />
//         <main className="flex-1">
//           <div className="mx-auto w-full max-w-4xl px-3 sm:px-4 py-10">
//             <button
//               onClick={() => navigate(-1)}
//               className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
//             >
//               <ArrowLeft className="h-4 w-4" /> Back
//             </button>
//             <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//               <p className="text-slate-700">{error}</p>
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
//           <div className="mx-auto w-full max-w-4xl px-3 sm:px-4">
//             <div className="mb-4 flex items-center justify-between">
//               <button
//                 onClick={() =>
//                   navigate(`/medical-records/view/${encodeURIComponent(recordId)}`)
//                 }
//                 className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
//               >
//                 <ArrowLeft className="h-4 w-4" /> Back to record
//               </button>
//             </div>

//             {/* Form card */}
//             <form
//               onSubmit={onSubmit}
//               className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
//             >
//               {/* thin accent */}
//               <div className="h-1 w-full bg-gradient-to-r from-emerald-500/80 via-emerald-400/70 to-teal-400/70" />
//               <div className="p-6 space-y-8">
//                 {/* Visit info */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Visit
//                   </legend>
//                   <div className="mt-3 grid gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Visit date &amp; time{" "}
//                         <span className="text-red-600">*</span>
//                       </label>
//                       <input
//                         type="datetime-local"
//                         value={visitDate}
//                         onChange={(e) => setVisitDate(e.target.value)}
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         required
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Visit type <span className="text-red-600">*</span>
//                       </label>
//                       <select
//                         value={visitType}
//                         onChange={(e) => setVisitType(e.target.value)}
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         required
//                       >
//                         <option value="">Select a type…</option>
//                         <option>General Checkup</option>
//                         <option>Vaccination</option>
//                         <option>Illness</option>
//                         <option>Injury</option>
//                         <option>Surgery</option>
//                         <option>Follow-up</option>
//                       </select>
//                     </div>
//                   </div>
//                 </fieldset>

//                 {/* Diagnosis */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Diagnosis
//                   </legend>
//                   <div className="mt-3 grid gap-4">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Primary diagnosis
//                       </label>
//                       <input
//                         type="text"
//                         value={primaryDx}
//                         onChange={(e) => setPrimaryDx(e.target.value)}
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         placeholder="e.g., Gastroenteritis"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Secondary issues (comma separated)
//                       </label>
//                       <input
//                         type="text"
//                         value={secondaryDx}
//                         onChange={(e) => setSecondaryDx(e.target.value)}
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         placeholder="e.g., Dehydration (mild), …"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Clinical notes
//                       </label>
//                       <textarea
//                         rows={4}
//                         value={notes}
//                         onChange={(e) => setNotes(e.target.value)}
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         placeholder="Observations, treatments given, etc."
//                       />
//                     </div>
//                   </div>
//                 </fieldset>

//                 {/* Prescriptions */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Prescriptions
//                   </legend>

//                   {/* Header row under legend (adds breathing room) */}
//                   <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//                     <p className="text-xs text-slate-500">
//                       Drug, dose, frequency, duration
//                     </p>
//                     <button
//                       type="button"
//                       onClick={addRx}
//                       className="self-start sm:self-auto inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
//                     >
//                       <Plus className="h-4 w-4" /> Add
//                     </button>
//                   </div>

//                   <div className="mt-4 space-y-4">
//                     {prescriptions.map((p, i) => (
//                       <div
//                         key={i}
//                         className="grid gap-3 sm:grid-cols-[1.2fr_1fr_1fr_1fr_auto]"
//                       >
//                         <input
//                           type="text"
//                           value={p.drug}
//                           onChange={(e) => onChangeRx(i, "drug", e.target.value)}
//                           placeholder="Drug"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <input
//                           type="text"
//                           value={p.dose}
//                           onChange={(e) => onChangeRx(i, "dose", e.target.value)}
//                           placeholder="Dose"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <input
//                           type="text"
//                           value={p.frequency}
//                           onChange={(e) =>
//                             onChangeRx(i, "frequency", e.target.value)
//                           }
//                           placeholder="Frequency"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <input
//                           type="text"
//                           value={p.duration}
//                           onChange={(e) =>
//                             onChangeRx(i, "duration", e.target.value)
//                           }
//                           placeholder="Duration"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeRx(i)}
//                           className="justify-self-start sm:justify-self-auto inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-100 hover:bg-red-100"
//                           title="Remove row"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </fieldset>

//                 {/* Lab Results */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Lab Results
//                   </legend>

//                   {/* Header row under legend (adds breathing room) */}
//                   <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//                     <p className="text-xs text-slate-500">
//                       Test, result, reference
//                     </p>
//                     <button
//                       type="button"
//                       onClick={addLab}
//                       className="self-start sm:self-auto inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
//                     >
//                       <Plus className="h-4 w-4" /> Add
//                     </button>
//                   </div>

//                   <div className="mt-4 space-y-4">
//                     {labs.map((l, i) => (
//                       <div
//                         key={i}
//                         className="grid gap-3 sm:grid-cols-[1.3fr_1fr_1fr_auto]"
//                       >
//                         <input
//                           type="text"
//                           value={l.name}
//                           onChange={(e) => onChangeLab(i, "name", e.target.value)}
//                           placeholder="Test (e.g., CBC)"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <input
//                           type="text"
//                           value={l.value}
//                           onChange={(e) => onChangeLab(i, "value", e.target.value)}
//                           placeholder="Result (e.g., WNL)"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <input
//                           type="text"
//                           value={l.range}
//                           onChange={(e) => onChangeLab(i, "range", e.target.value)}
//                           placeholder="Reference"
//                           className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => removeLab(i)}
//                           className="justify-self-start sm:justify-self-auto inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-100 hover:bg-red-100"
//                           title="Remove row"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </fieldset>

//                 {/* Vitals */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Vitals
//                   </legend>
//                   <div className="mt-3 grid gap-3 sm:grid-cols-3">
//                     <InputLabeled
//                       label="Weight"
//                       value={vitals.weight}
//                       onChange={(v) => setVitals({ ...vitals, weight: v })}
//                       placeholder="e.g., 18.2 kg"
//                     />
//                     <InputLabeled
//                       label="Temperature"
//                       value={vitals.temperature}
//                       onChange={(v) => setVitals({ ...vitals, temperature: v })}
//                       placeholder="e.g., 38.8 °C"
//                     />
//                     <InputLabeled
//                       label="Heart rate"
//                       value={vitals.heartRate}
//                       onChange={(v) => setVitals({ ...vitals, heartRate: v })}
//                       placeholder="e.g., 110 bpm"
//                     />
//                     <InputLabeled
//                       label="Resp. rate"
//                       value={vitals.respRate}
//                       onChange={(v) => setVitals({ ...vitals, respRate: v })}
//                       placeholder="e.g., 28 bpm"
//                     />
//                     <InputLabeled
//                       label="BCS"
//                       value={vitals.bcs}
//                       onChange={(v) => setVitals({ ...vitals, bcs: v })}
//                       placeholder="e.g., 5/9"
//                     />
//                   </div>
//                 </fieldset>

//                 {/* Follow-up */}
//                 <fieldset>
//                   <legend className="text-sm font-semibold text-slate-900">
//                     Follow-up
//                   </legend>
//                   <div className="mt-3 grid gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Next visit (date)
//                       </label>
//                       <input
//                         type="date"
//                         value={followUp.date}
//                         onChange={(e) =>
//                           setFollowUp({ ...followUp, date: e.target.value })
//                         }
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-slate-600 mb-1">
//                         Instructions
//                       </label>
//                       <input
//                         type="text"
//                         value={followUp.notes}
//                         onChange={(e) =>
//                           setFollowUp({ ...followUp, notes: e.target.value })
//                         }
//                         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//                         placeholder="e.g., Recheck hydration; adjust diet gradually."
//                       />
//                     </div>
//                   </div>
//                 </fieldset>

//                 {/* Error */}
//                 {error && (
//                   <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
//                     {error}
//                   </div>
//                 )}

//                 {/* Actions */}
//                 <div className="flex items-center justify-end gap-2">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       navigate(`/medical-records/view/${encodeURIComponent(recordId)}`)
//                     }
//                     className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
//                   >
//                     <ArrowLeft className="h-4 w-4" />
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={saving}
//                     className="inline-flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
//                   >
//                     <Save className="h-4 w-4" />
//                     {saving ? "Saving…" : "Save Changes"}
//                   </button>
//                 </div>
//               </div>
//             </form>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// }

// /* ----------------- Small helper component ----------------- */

// function InputLabeled({ label, value, onChange, placeholder }) {
//   return (
//     <div>
//       <label className="block text-xs font-medium text-slate-600 mb-1">
//         {label}
//       </label>
//       <input
//         type="text"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
//       />
//     </div>
//   );
// }

// /* ----------------- Utils ----------------- */

// function toLocalDatetimeValue(isoString) {
//   if (!isoString) return "";
//   const d = new Date(isoString);
//   const pad = (n) => String(n).padStart(2, "0");
//   const yyyy = d.getFullYear();
//   const mm = pad(d.getMonth() + 1);
//   const dd = pad(d.getDate());
//   const hh = pad(d.getHours());
//   const mi = pad(d.getMinutes());
//   return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
// }
// function fromLocalDatetimeValue(local) {
//   const d = new Date(local);
//   return d.toISOString();
// }
// function splitByComma(s) {
//   return s
//     .split(",")
//     .map((x) => x.trim())
//     .filter(Boolean);
// }

// /* ----------------- Mock API (replace with real) ----------------- */

// async function mockFetchRecord(id) {
//   await sleep(250);
//   if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
//   return {
//     id,
//     visitDate: "2025-09-02T13:10:00Z",
//     visitType: "Illness",
//     diagnosis: { primary: "Gastroenteritis", secondary: ["Dehydration (mild)"] },
//     notes:
//       "Owner reports vomiting and soft stool for 2 days. Appetite reduced. Gave subcutaneous fluids and antiemetic.",
//     prescriptions: [
//       { drug: "Maropitant", dose: "2 mg/kg", frequency: "SID", duration: "3 days" },
//       { drug: "Metronidazole", dose: "10 mg/kg", frequency: "BID", duration: "5 days" },
//     ],
//     labs: [
//       { name: "CBC", value: "WNL", range: "—" },
//       { name: "Chemistry", value: "Mild electrolyte imbalance", range: "—" },
//     ],
//     vitals: {
//       weight: "18.2 kg",
//       temperature: "39.3 °C",
//       heartRate: "110 bpm",
//       respRate: "28 bpm",
//       bcs: "5/9",
//     },
//     followUp: { date: "2025-09-09", notes: "Recheck hydration; adjust diet gradually." },
//   };
// }

// async function mockUpdateRecord(id, payload) {
//   await sleep(300);
//   if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
//   return { ok: true };
// }

// function sleep(ms) {
//   return new Promise((res) => setTimeout(res, ms));
// }


import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api"; // Assuming you have axios set up in config/api.js

export default function MedicalRecordEdit() {
  const { recordId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ----- Form state -----
  const [visitDate, setVisitDate] = useState(""); // datetime-local
  const [visitType, setVisitType] = useState("");
  const [primaryDx, setPrimaryDx] = useState("");
  const [secondaryDx, setSecondaryDx] = useState(""); // comma-separated
  const [notes, setNotes] = useState("");

  const [prescriptions, setPrescriptions] = useState([
    { drug: "", dose: "", frequency: "", duration: "" },
  ]);

  const [labs, setLabs] = useState([{ name: "", value: "", range: "" }]);

  const [vitals, setVitals] = useState({
    weight: "",
    temperature: "",
    heartRate: "",
    respRate: "",
    bcs: "",
  });

  const [followUp, setFollowUp] = useState({
    date: "", // date
    notes: "",
  });

  // ----- Load existing record (real API) -----
  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await api.get(`/medicalReports/${recordId}`);
        console.log("API Response: ", response);  // Log the API response for debugging
        if (ignore) return;

        const data = response.data;

        if (!data) {
          setError("No data found for this record.");
          return;
        }

        setVisitDate(toLocalDatetimeValue(data.visitDate));
        setVisitType(data.visitType || "");
        setPrimaryDx(data.diagnosis?.primary || "");
        setSecondaryDx((data.diagnosis?.secondary || []).join(", "));
        setNotes(data.notes || "");

        setPrescriptions(
          data.prescriptions?.length
            ? data.prescriptions
            : [{ drug: "", dose: "", frequency: "", duration: "" }]
        );

        setLabs(
          data.labs?.length ? data.labs : [{ name: "", value: "", range: "" }]
        );

        setVitals({
          weight: data.vitals?.weight || "",
          temperature: data.vitals?.temperature || "",
          heartRate: data.vitals?.heartRate || "",
          respRate: data.vitals?.respRate || "",
          bcs: data.vitals?.bcs || "",
        });

        setFollowUp({
          date: toLocalDateValue(data.followUp?.date) || "",
          notes: data.followUp?.notes || "",
        });
      } catch (e) {
        if (!ignore) {
          console.error("Error while loading record: ", e);  // Log error details
          setError("Failed to load the record.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [recordId]);


  // ----- Handlers ----

  function onChangeRx(i, key, val) {
    setPrescriptions((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: val };
      return next;
    });
  }
  function addRx() {
    setPrescriptions((prev) => [
      ...prev,
      { drug: "", dose: "", frequency: "", duration: "" },
    ]);
  }
  function removeRx(i) {
    setPrescriptions((prev) =>
      prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev
    );
  }

  function onChangeLab(i, key, val) {
    setLabs((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [key]: val };
      return next;
    });
  }
  function addLab() {
    setLabs((prev) => [...prev, { name: "", value: "", range: "" }]);
  }
  function removeLab(i) {
    setLabs((prev) =>
      prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev
    );
  }


  const validateForm = () => {
    // Check if required fields are filled
    if (!visitDate || !visitType || !primaryDx || !vitals.weight || !vitals.temperature || !vitals.heartRate || !vitals.respRate || !vitals.bcs) {
      setError("All fields are required.");
      return false;
    }

    // Validate weight (should have a number and unit)
    const weightRegex = /^\d+(\.\d+)?\s*kg$/;
    if (!weightRegex.test(vitals.weight)) {
      setError("Weight must be in the format: '18 kg'");
      return false;
    }

    // Validate temperature (should have a number and unit)
    const tempRegex = /^\d+(\.\d+)?\s*C$/;
    if (!tempRegex.test(vitals.temperature)) {
      setError("Temperature must be in the format: '38.8 °C'");
      return false;
    }

    // Validate heart rate (should be a number with 'bpm' unit)
    const heartRateRegex = /^\d+\s*bpm$/;
    if (!heartRateRegex.test(vitals.heartRate)) {
      setError("Heart rate must be in the format: '110 bpm'");
      return false;
    }

    // Validate resp rate (should be a number with 'bpm' unit)
    const respRateRegex = /^\d+\s*bpm$/;
    if (!respRateRegex.test(vitals.respRate)) {
      setError("Resp rate must be in the format: '28 bpm'");
      return false;
    }

    // Validate BCS (should be in the format: '5/9')
    const bcsRegex = /^\d\/\d$/;
    if (!bcsRegex.test(vitals.bcs)) {
      setError("BCS must be in the format: '5/9'");
      return false;
    }

    // Validate the visitType enum value
    const validVisitTypes = ["General Checkup", "Vaccination", "Illness", "Injury", "Surgery", "Follow-up"];
    if (!validVisitTypes.includes(visitType)) {
      setError("Invalid visit type.");
      return false;
    }

    // Validate secondary diagnosis (should be comma-separated)
    if (secondaryDx && !/^[a-zA-Z0-9\s,]+$/.test(secondaryDx)) {
      setError("Secondary diagnosis must be comma-separated values.");
      return false;
    }

    return true;
  };


  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    if (!visitDate || !visitType) {
      setError("Visit date/time and visit type are required.");
      setSaving(false);
      return;
    }


    if (!validateForm()) {
      setSaving(false);
      return;
    }

    const payload = {
      visitDate: fromLocalDatetimeValue(visitDate), // back to ISO
      visitType,
      diagnosis: {
        primary: primaryDx || "",
        secondary: splitByComma(secondaryDx),
      },
      notes,
      prescriptions: prescriptions.filter(
        (p) => !!(p.drug || p.dose || p.frequency || p.duration)
      ),
      labs: labs.filter((l) => !!(l.name || l.value || l.range)),
      vitals,
      followUp: {
        date: followUp.date || "",
        notes: followUp.notes || "",
      },
    };

    try {
      await api.put(`/medicalReports/${recordId}`, payload); // PUT to update the record
      navigate(`/medical-records/view/${recordId}`, {
        replace: true,
      });
    } catch (e) {
      setError("Failed to save changes. Please try again.");
      setSaving(false);
    }
  }

  // ----- Loading and error states -----
  if (loading) {
    return (
      <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <div className="mx-auto w-full max-w-4xl px-3 sm:px-4 py-10">
            <div className="h-10 w-40 rounded-lg bg-slate-100 animate-pulse mb-6" />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="h-6 w-64 bg-slate-100 rounded mb-4 animate-pulse" />
              <div className="h-40 w-full bg-slate-100 rounded animate-pulse" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error && !saving && visitDate === "" && visitType === "") {
    return (
      <div className="min-h-dvh sm:min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <div className="mx-auto w-full max-w-4xl px-3 sm:px-4 py-10">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-slate-700">{error}</p>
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
          <div className="mx-auto w-full max-w-4xl px-3 sm:px-4">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={() =>
                  navigate(`/medical-records/view/${encodeURIComponent(recordId)}`)
                }
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
              >
                <ArrowLeft className="h-4 w-4" /> Back to record
              </button>
            </div>

            {/* Form card */}
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              {/* thin accent */}
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500/80 via-emerald-400/70 to-teal-400/70" />
              <div className="p-6 space-y-8">
                {/* Visit info */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Visit
                  </legend>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Visit date &amp; time{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="datetime-local"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Visit type <span className="text-red-600">*</span>
                      </label>
                      <select
                        value={visitType}
                        onChange={(e) => setVisitType(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        required
                      >
                        <option value="">Select a type…</option>
                        <option>General Checkup</option>
                        <option>Vaccination</option>
                        <option>Illness</option>
                        <option>Injury</option>
                        <option>Surgery</option>
                        <option>Follow-up</option>
                      </select>
                    </div>
                  </div>
                </fieldset>

                {/* Diagnosis */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Diagnosis
                  </legend>
                  <div className="mt-3 grid gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Primary diagnosis
                      </label>
                      <input
                        type="text"
                        value={primaryDx}
                        onChange={(e) => setPrimaryDx(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        placeholder="e.g., Gastroenteritis"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Secondary issues (comma separated)
                      </label>
                      <input
                        type="text"
                        value={secondaryDx}
                        onChange={(e) => setSecondaryDx(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        placeholder="e.g., Dehydration (mild), …"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Clinical notes
                      </label>
                      <textarea
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        placeholder="Observations, treatments given, etc."
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Prescriptions */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Prescriptions
                  </legend>

                  {/* Header row under legend (adds breathing room) */}
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Drug, dose, frequency, duration
                    </p>
                    <button
                      type="button"
                      onClick={addRx}
                      className="self-start sm:self-auto inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>

                  <div className="mt-4 space-y-4">
                    {prescriptions.map((p, i) => (
                      <div
                        key={i}
                        className="grid gap-3 sm:grid-cols-[1.2fr_1fr_1fr_1fr_auto]"
                      >
                        <input
                          type="text"
                          value={p.drug}
                          onChange={(e) => onChangeRx(i, "drug", e.target.value)}
                          placeholder="Drug"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <input
                          type="text"
                          value={p.dose}
                          onChange={(e) => onChangeRx(i, "dose", e.target.value)}
                          placeholder="Dose"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <input
                          type="text"
                          value={p.frequency}
                          onChange={(e) =>
                            onChangeRx(i, "frequency", e.target.value)
                          }
                          placeholder="Frequency"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <input
                          type="text"
                          value={p.duration}
                          onChange={(e) =>
                            onChangeRx(i, "duration", e.target.value)
                          }
                          placeholder="Duration"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeRx(i)}
                          className="justify-self-start sm:justify-self-auto inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-100 hover:bg-red-100"
                          title="Remove row"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </fieldset>

                {/* Lab Results */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Lab Results
                  </legend>

                  {/* Header row under legend (adds breathing room) */}
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Test, result, reference
                    </p>
                    <button
                      type="button"
                      onClick={addLab}
                      className="self-start sm:self-auto inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>

                  <div className="mt-4 space-y-4">
                    {labs.map((l, i) => (
                      <div
                        key={i}
                        className="grid gap-3 sm:grid-cols-[1.3fr_1fr_1fr_auto]"
                      >
                        <input
                          type="text"
                          value={l.name}
                          onChange={(e) => onChangeLab(i, "name", e.target.value)}
                          placeholder="Test (e.g., CBC)"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <input
                          type="text"
                          value={l.value}
                          onChange={(e) => onChangeLab(i, "value", e.target.value)}
                          placeholder="Result (e.g., WNL)"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <input
                          type="text"
                          value={l.range}
                          onChange={(e) => onChangeLab(i, "range", e.target.value)}
                          placeholder="Reference"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeLab(i)}
                          className="justify-self-start sm:justify-self-auto inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-100 hover:bg-red-100"
                          title="Remove row"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </fieldset>

                {/* Vitals */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Vitals
                  </legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <InputLabeled
                      label="Weight"
                      value={vitals.weight}
                      onChange={(v) => setVitals({ ...vitals, weight: v })}
                      placeholder="e.g., 18.2 kg"
                    />
                    <InputLabeled
                      label="Temperature"
                      value={vitals.temperature}
                      onChange={(v) => setVitals({ ...vitals, temperature: v })}
                      placeholder="e.g., 38.8 °C"
                    />
                    <InputLabeled
                      label="Heart rate"
                      value={vitals.heartRate}
                      onChange={(v) => setVitals({ ...vitals, heartRate: v })}
                      placeholder="e.g., 110 bpm"
                    />
                    <InputLabeled
                      label="Resp. rate"
                      value={vitals.respRate}
                      onChange={(v) => setVitals({ ...vitals, respRate: v })}
                      placeholder="e.g., 28 bpm"
                    />
                    <InputLabeled
                      label="BCS"
                      value={vitals.bcs}
                      onChange={(v) => setVitals({ ...vitals, bcs: v })}
                      placeholder="e.g., 5/9"
                    />
                  </div>
                </fieldset>

                {/* Follow-up */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Follow-up
                  </legend>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Next visit (date)
                      </label>
                      <input
                        type="date"
                        value={followUp.date}
                        min={new Date(Date.now() + 86400000).toISOString().split("T")[0]}
                        onChange={(e) =>
                          setFollowUp({ ...followUp, date: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Instructions
                      </label>
                      <input
                        type="text"
                        value={followUp.notes}
                        onChange={(e) =>
                          setFollowUp({ ...followUp, notes: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                        placeholder="e.g., Recheck hydration; adjust diet gradually."
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Error */}
                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/medical-records/view/${encodeURIComponent(recordId)}`)
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Saving…" : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// /* ----------------- Small helper component ----------------- */

function InputLabeled({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
      />
    </div>
  );
}

/* ----------------- Utils ----------------- */

function toLocalDatetimeValue(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  const hh = pad(d.getHours());
  const mi = pad(d.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
}

function toLocalDateValue(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  return `${yyyy}-${mm}-${dd}`;
}


function fromLocalDatetimeValue(local) {
  const d = new Date(local);
  return d.toISOString();
}
function splitByComma(s) {
  return s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

/* ----------------- Mock API (replace with real) ----------------- */

async function mockFetchRecord(id) {
  await sleep(250);
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
  return {
    id,
    visitDate: "2025-09-02T13:10:00Z",
    visitType: "Illness",
    diagnosis: { primary: "Gastroenteritis", secondary: ["Dehydration (mild)"] },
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
    followUp: { date: "2025-09-09", notes: "Recheck hydration; adjust diet gradually." },
  };
}

async function mockUpdateRecord(id, payload) {
  await sleep(300);
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid ObjectId");
  return { ok: true };
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
