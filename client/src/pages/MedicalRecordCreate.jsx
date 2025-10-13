
/* ----------------- Small helper components ----------------- */

function InputText({ label, value, onChange, placeholder }) {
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
        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
      />
    </div>
  );
}
function InputBare({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
    />
  );
}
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
        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
      />
    </div>
  );
}

/* ----------------- Utils ----------------- */

function defaultLocalNow() {
  const d = new Date();
  d.setSeconds(0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function shortId(id, start = 6, end = 4) {
  if (!id) return "";
  if (id.length <= start + end) return id;
  return `${id.slice(0, start)}…${id.slice(-end)}`;
}

function splitByComma(s) {
  return s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

function fromLocalDatetimeValue(local) {
  const d = new Date(local);
  return d.toISOString();
}

// Generate a Mongo-like ObjectId (client-side mock only)
function generateObjectId() {
  const hex = "0123456789abcdef";
  let id = "";
  for (let i = 0; i < 24; i++) {
    id += hex[Math.floor(Math.random() * 16)];
  }
  return id;
}

/* ----------------- Mock Pet search API (replace with real) ----------------- */

async function mockFindPetById(id, all) {
  await sleep(200);
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  return all.find((p) => p.id.toLowerCase() === id.toLowerCase()) || null;
}

/* ----------------- Mock Create API (replace with real) ----------------- */

async function mockCreateRecord(payload) {
  await sleep(300);
  // In real app: POST to your API and return created resource (_id from server)
  return payload;
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}


import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  PawPrint,
  Search as SearchIcon,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";  // Assuming api is setup with axios

/**
 * MedicalRecordCreate.jsx
 * - Vet selects exactly ONE pet by searching ObjectId or clicking a suggestion.
 * - Suggestions appear ONLY after the user types something.
 * - After a pet is selected, search controls are disabled (Change to re-enable).
 * - Alignment fixes: consistent heights, grid, spacing, and button/input alignment.
 * - On submit -> navigate back to /medical-records with a success toast (mock).
 */

export default function MedicalRecordCreate() {
  const navigate = useNavigate();

  // Get current vet from the backend (replace mock)
  const [currentVet, setCurrentVet] = useState(null);

  useEffect(() => {
    const fetchVetDetails = async () => {
      try {
        // Get the token from localStorage or sessionStorage
        const token = localStorage.getItem("token"); // assuming the token is stored here
        if (!token) {
          throw new Error("No token found, please login first.");
        }

        // Add the token to the headers for the API request
        const response = await api.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,  // Add token to the headers
          },
        });

        setCurrentVet(response.data); // Set the vet details
      } catch (error) {
        console.error("Error fetching vet details:", error);
      }
    };

    fetchVetDetails();
  }, []);


  // -------- Pet search states --------
  const [allPets, setAllPets] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [petLoading, setPetLoading] = useState(false);
  const [petError, setPetError] = useState("");
  const [selectedPet, setSelectedPet] = useState(null);

  const trimmed = searchId.trim();
  const isValidObjectId = /^[a-f0-9]{24}$/i.test(trimmed);

  // Fetch pets from the backend for the current vet
  useEffect(() => {
    const fetchPets = async () => {
      if (currentVet) {
        try {
          const response = await api.get(`/vetPets`);
          setAllPets(response.data);
        } catch (error) {
          console.error("Error fetching pets:", error);
        }
      }
    };

    fetchPets();
  }, [currentVet]);


  // Suggestions (only after typing; hidden if a pet is selected)
  const suggestions = useMemo(() => {
    if (selectedPet) return [];
    if (trimmed.length === 0) return []; // <-- only show after typing
    const q = trimmed.toLowerCase();
    return allPets
      .filter(
        (p) =>
          (p._id && p._id.toLowerCase().includes(q)) ||
          (p.petName && p.petName.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [allPets, trimmed, selectedPet]);



  async function runSearch() {
    if (selectedPet) return; // locked
    setPetError("");
    setPetLoading(true);
    try {
      const pet = await api.get(`/pets/${trimmed}`); // Get pet by ID from backend
      if (!pet) {
        setPetError("No pet found for that ObjectId.");
      } else {
        setSelectedPet(pet.data); // lock selection
      }
    } catch {
      setPetError("Search failed. Check the ID and try again.");
    } finally {
      setPetLoading(false);
    }
  }

  function chooseSuggestion(pet) {
    setSelectedPet(pet); // immediate selection, lock the search
    setSearchId(pet._id);
    setPetError("");
  }

  function clearSelection() {
    setSelectedPet(null);
    setSearchId("");
    setPetError("");
  }

  // -------- Form state (same as edit) --------
  const [visitDate, setVisitDate] = useState(defaultLocalNow()); // datetime-local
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
    date: "", // date only
    notes: "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // -------- Handlers for dynamic rows --------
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

    if (!selectedPet?._id) {
      setError("Please select a pet before creating the record.");
      setSaving(false);
      return;
    }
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
      petId: selectedPet._id,
      vetDoctorId: currentVet._id, // Use the current vet's ID
      visitDate: fromLocalDatetimeValue(visitDate),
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
      followUp,
    };

    try {
      await api.post("/medicalReports/create", payload); // POST to create a medical report
      navigate(`/medical-records/${currentVet._id}`, {
        replace: true,
        state: {
          toast: {
            type: "success",
            message: `New record created for ${selectedPet.name}`,
          },
        },
      });
    } catch {
      setError("Failed to create record. Please try again.");
      setSaving(false);
    }
  }

  return (
    <div className="min-h-dvh sm:min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <section className="py-8 md:py-10">
          <div className="mx-auto w-full max-w-4xl px-3 sm:px-4">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>

            {/* Form card */}
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500/80 via-emerald-400/70 to-teal-400/70" />
              <div className="p-6 space-y-8">
                {/* Pet lookup / single selection */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Pet (search by ObjectId or name)
                  </legend>

                  <div className="mt-3 grid gap-3">
                    {/* Input + Button aligned cleanly */}
                    <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                      <div className="relative">
                        <label className="mb-1 block text-xs font-medium text-slate-600">
                          Search
                        </label>
                        <div className="relative">
                          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                            type="text"
                            placeholder="Enter 24-char ObjectId or start typing pet name…"
                            className={`h-11 w-full rounded-full border border-slate-300 bg-white pl-10 pr-4 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 ${selectedPet
                              ? "opacity-70 pointer-events-none select-none bg-slate-50"
                              : ""
                              } ${/^[a-f0-9]{0,24}$/i.test(trimmed) ? "font-mono" : ""}`}
                            aria-label="Pet search"
                            disabled={!!selectedPet}
                          />
                        </div>
                        {!selectedPet && (
                          <p className="mt-1 text-xs text-slate-500">
                            {isValidObjectId
                              ? "Press Search or click a suggestion."
                              : trimmed.length === 0
                                ? "Start typing to see suggestions…"
                                : "Type a full 24-char ObjectId or pick a suggestion."}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Suggestions */}
                    {!selectedPet && trimmed.length > 0 && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-2">
                        <div className="text-xs font-medium text-slate-600 px-1 mb-1">
                          Suggestions
                        </div>
                        {suggestions.length > 0 ? (
                          <div className="grid gap-1 sm:grid-cols-2">
                            {suggestions.map((p) => (
                              <button
                                key={p._id}
                                type="button"
                                onClick={() => chooseSuggestion(p)}
                                className="flex items-center gap-3 rounded-lg bg-white border border-slate-200 px-3 py-2 text-left hover:border-emerald-200 hover:bg-emerald-50/40 transition"
                                title={`Select ${p.petName}`}
                              >
                                <img
                                  src={p.image}
                                  alt={p.petName}
                                  className="h-9 w-9 rounded-full object-cover ring-1 ring-emerald-100"
                                />
                                <div className="min-w-0">
                                  <div className="truncate text-sm font-medium text-slate-800">
                                    {p.petName}
                                  </div>
                                  <div className="truncate font-mono text-xs text-slate-500">
                                    #{shortId(p._id)}
                                  </div>
                                </div>
                                <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600 opacity-80" />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="px-2 py-3 text-xs text-slate-500">
                            No matches. Try a different name or the exact ObjectId.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Selected pet chip */}
                    {selectedPet && (
                      <div className="mt-1 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                        <img
                          src={selectedPet.image}
                          alt={selectedPet.name}
                          className="h-12 w-12 rounded-full object-cover ring-1 ring-emerald-100"
                        />
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 flex items-center gap-1">
                            <PawPrint className="h-4 w-4 text-emerald-600" />
                            <span className="truncate">{selectedPet.petName}</span>
                          </div>
                          <div className="font-mono text-xs text-slate-600 truncate">
                            #{selectedPet._id}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearSelection}
                          className="ml-auto inline-flex h-9 items-center rounded-full border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                          title="Change selected pet"
                        >
                          Change
                        </button>
                      </div>
                    )}

                    {petError && !selectedPet && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                        {petError}
                      </div>
                    )}
                  </div>
                </fieldset>

                {/* Visit info */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-900">
                    Visit
                  </legend>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Visit date &amp; time <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="datetime-local"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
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
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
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
                    <InputText
                      label="Primary diagnosis"
                      value={primaryDx}
                      onChange={setPrimaryDx}
                      placeholder="e.g., Gastroenteritis"
                    />
                    <InputText
                      label="Secondary issues (comma separated)"
                      value={secondaryDx}
                      onChange={setSecondaryDx}
                      placeholder="e.g., Dehydration (mild), …"
                    />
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
                        <InputBare
                          placeholder="Drug"
                          value={p.drug}
                          onChange={(v) => onChangeRx(i, "drug", v)}
                        />
                        <InputBare
                          placeholder="Dose"
                          value={p.dose}
                          onChange={(v) => onChangeRx(i, "dose", v)}
                        />
                        <InputBare
                          placeholder="Frequency"
                          value={p.frequency}
                          onChange={(v) => onChangeRx(i, "frequency", v)}
                        />
                        <InputBare
                          placeholder="Duration"
                          value={p.duration}
                          onChange={(v) => onChangeRx(i, "duration", v)}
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

                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">Test, result, reference</p>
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
                        <InputBare
                          placeholder="Test (e.g., CBC)"
                          value={l.name}
                          onChange={(v) => onChangeLab(i, "name", v)}
                        />
                        <InputBare
                          placeholder="Result (e.g., WNL)"
                          value={l.value}
                          onChange={(v) => onChangeLab(i, "value", v)}
                        />
                        <InputBare
                          placeholder="Reference"
                          value={l.range}
                          onChange={(v) => onChangeLab(i, "range", v)}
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
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                      />
                    </div>
                    <InputText
                      label="Instructions"
                      value={followUp.notes}
                      onChange={(v) => setFollowUp({ ...followUp, notes: v })}
                      placeholder="e.g., Recheck hydration; adjust diet gradually."
                    />
                  </div>
                </fieldset>

                {/* Error (form-level) */}
                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Creating…" : "Create Record"}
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
