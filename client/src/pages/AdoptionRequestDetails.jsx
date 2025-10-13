import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../config/api";
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  User,
  Mail,
  Phone,
  PawPrint,
  Calendar,
  MapPin,
  ShieldAlert,
  Scale,
} from "lucide-react";

export default function AdoptionRequestDetails() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);         // current logged in user
  const [reqData, setReqData] = useState(null);   // adoption request
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);       // {type, message}
  const [newStatus, setNewStatus] = useState("Pending"); // select control

  // fetch request + user
  useEffect(() => {
    const run = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setErr("You must be logged in to view this request.");
          setLoading(false);
          return;
        }

        const [{ data: me }, { data: r }] = await Promise.all([
          api.get("/users/profile", { headers: { Authorization: `Bearer ${token}` } }),
          api.get(`/adoptions/${requestId}`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setUser(me);
        setReqData(r);
        setNewStatus(r.status || "Pending");
      } catch (e) {
        console.error(e);
        const code = e?.response?.status;
        if (code === 404) setErr("Adoption request not found.");
        else if (code === 403) setErr("You are not allowed to view this request.");
        else setErr("Failed to load the adoption request.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [requestId]);

  const isShelterOrAdmin = useMemo(() => {
    const role = user?.role;
    return role === "shelter_staff" || role === "admin";
  }, [user]);

  const isPending = (reqData?.status || "").toLowerCase() === "pending";
  const petMissing = !reqData?.pet;

  const setToastMsg = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 2200);
  };

  const onChangeStatus = (val) => setNewStatus(val);

  const handleConfirm = async () => {
    if (!reqData || !isShelterOrAdmin) return;

    if (!isPending) {
      setToastMsg("error", "Only pending requests can be changed.");
      return;
    }

    if (newStatus !== "Approved" && newStatus !== "Rejected") {
      setToastMsg("error", "Choose Approved or Rejected.");
      return;
    }

    if (newStatus === "Approved" && petMissing) {
      setToastMsg("error", "This pet no longer exists. Cannot approve.");
      return;
    }

    const token = localStorage.getItem("token");
    setSaving(true);
    try {
      // 1) update request status
      await api.patch(
        `/adoptions/${requestId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 2) if approved → transfer ownership to adopter
      if (newStatus === "Approved") {
        const petId = reqData.pet._id;
        const adopterId = reqData.adopter._id;

        await api.patch(
          `/adoptPets/${petId}/transfer`,
          { newOwnerId: adopterId },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setToastMsg("success", "Request approved. Ownership transferred.");
        // small delay, then go to adoptor's adopted pets page or generic view
        setTimeout(() => navigate("/myAdoptedPets"), 800);
        return;
      }

      // 3) if rejected → stay here and refresh status locally
      setReqData((prev) => ({ ...prev, status: "Rejected" }));
      setToastMsg("success", "Request rejected.");
    } catch (e) {
      console.error("Status update error:", e);
      const msg =
        e?.response?.data?.message ||
        (e?.response?.status === 403
          ? "Not allowed to update this request."
          : "Failed to update request.");
      setToastMsg("error", msg);
    } finally {
      setSaving(false);
    }
  };

  // UI helpers
  const InfoRow = ({ label, value, icon }) => (
    <div className="flex items-center gap-3">
      {icon}
      <div>
        <p className="text-xs text-emerald-700/70">{label}</p>
        <p className="font-medium text-emerald-900">{value || "-"}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <div className="flex items-center gap-3 text-emerald-700">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin" />
          <span className="font-medium text-lg">Loading request…</span>
        </div>
      </div>
    );
  }

  if (err || !reqData) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-emerald-50 pt-20">
          <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-emerald-100">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-rose-600" />
              </div>
              <h2 className="text-2xl font-bold text-rose-700 mb-2">Unable to open request</h2>
              <p className="text-gray-600 mb-6">{err || "Something went wrong."}</p>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-200 bg-white text-emerald-700 font-medium hover:bg-emerald-50 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" /> Go Back
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const { adopter, pet, status, createdAt, updatedAt, reasonForAdoption, carePlan, adopterAddress, adopterPhone, adoptionNotes, adopterExperience, howWillCare } =
    reqData;

  const statusBadge = (s) => {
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
      <span className={`${base} ${map[s] || ""}`}>
        <span className={`h-2 w-2 rounded-full ${dot[s] || ""}`} />
        {s}
      </span>
    );
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-emerald-700 font-medium hover:bg-emerald-50 transition-colors self-start"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>

            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-emerald-700" />
              <span className="font-semibold text-emerald-900">Adoption Request</span>
              <span className="font-mono text-xs text-emerald-700/80">{reqData._id}</span>
              {statusBadge(status)}
            </div>
          </div>

          {/* Toast */}
          {toast && (
            <div
              className={`mb-4 rounded-lg px-4 py-3 flex items-center gap-2 ${
                toast.type === "success"
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                  : "bg-rose-100 text-rose-800 border border-rose-200"
              }`}
            >
              {toast.type === "success" ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              <span className="text-sm">{toast.message}</span>
            </div>
          )}

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Adopter & Meta */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-4">Adopter</h3>
                <div className="space-y-4">
                  <InfoRow
                    label="Name"
                    value={adopter?.name}
                    icon={<User className="w-4 h-4 text-emerald-700" />}
                  />
                  <InfoRow
                    label="Email"
                    value={adopter?.email}
                    icon={<Mail className="w-4 h-4 text-emerald-700" />}
                  />
                  <InfoRow
                    label="Phone"
                    value={adopterPhone || adopter?.phone || "—"}
                    icon={<Phone className="w-4 h-4 text-emerald-700" />}
                  />
                  <InfoRow
                    label="Address"
                    value={adopterAddress}
                    icon={<MapPin className="w-4 h-4 text-emerald-700" />}
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-4">Request Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-800/80">Created</span>
                    <span className="font-medium">{new Date(createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-800/80">Updated</span>
                    <span className="font-medium">{new Date(updatedAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Pet & Answers */}
            <div className="lg:col-span-2 space-y-6">
              {/* Pet card */}
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
                <div className="grid sm:grid-cols-3 gap-0">
                  <div className="sm:col-span-1 relative bg-emerald-50 min-h-[220px] flex items-center justify-center">
                    {pet ? (
                      <img
                        src={pet.image}
                        alt={pet.petName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="p-6 text-center text-emerald-600">
                        <PawPrint className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="font-medium">Pet not found / deleted</p>
                      </div>
                    )}
                    {pet?.breed && (
                      <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white px-3 py-1 text-xs font-semibold shadow">
                        <PawPrint className="w-3.5 h-3.5" />
                        {pet.breed}
                      </div>
                    )}
                  </div>
                  <div className="sm:col-span-2 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-emerald-900">{pet?.petName || "—"}</h3>
                        <p className="text-emerald-700">{pet?.sex} • {pet?.age}</p>
                      </div>
                      {pet?.weight && (
                        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm border border-emerald-100 text-emerald-700">
                          <Scale className="w-4 h-4" />
                          {pet.weight}
                        </div>
                      )}
                    </div>
                    {pet?.blurb && (
                      <p className="text-gray-700 leading-relaxed">{pet.blurb}</p>
                    )}
                    {pet?.location && (
                      <div className="mt-3 inline-flex items-center gap-2 text-sm text-emerald-700">
                        <MapPin className="w-4 h-4" />
                        {pet.location}
                      </div>
                    )}
                    {pet && (
                      <div className="mt-4">
                        <Link
                          to={`/adoptPet/${pet._id}`}
                          className="text-emerald-700 hover:text-emerald-900 underline text-sm"
                        >
                          View pet page
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Answers */}
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6">
                <h3 className="text-lg font-bold text-emerald-900 mb-4">Applicant Answers</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <AnswerBlock title="Reason for Adoption" text={reasonForAdoption} />
                  <AnswerBlock title="Care Plan" text={carePlan} />
                  <AnswerBlock title="Experience with Pets" text={adopterExperience} />
                  <AnswerBlock title="How will you ensure well-being?" text={howWillCare} />
                  {adoptionNotes && (
                    <div className="md:col-span-2">
                      <AnswerBlock title="Additional Notes" text={adoptionNotes} />
                    </div>
                  )}
                </div>
              </div>

              {/* Status controls (shelter/admin only) */}
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-emerald-800/80">Current status:</span>
                    {statusBadge(reqData.status)}
                  </div>

                  {isShelterOrAdmin ? (
                    <div className="flex items-center gap-3">
                      <select
                        value={newStatus}
                        onChange={(e) => onChangeStatus(e.target.value)}
                        disabled={!isPending || saving}
                        className={`px-3 py-2 rounded-lg border ${
                          isPending ? "border-emerald-300" : "border-gray-300 bg-gray-100 text-gray-500"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <button
                        onClick={handleConfirm}
                        disabled={!isPending || saving}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white ${
                          !isPending || saving
                            ? "bg-emerald-300 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                        title={!isPending ? "Only pending requests can be changed" : undefined}
                      >
                        {saving ? (
                          <span className="inline-block w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        ) : (
                          <CheckCircle className="w-4 h-4" />
                        )}
                        Confirm
                      </button>
                    </div>
                  ) : (
                    <div className="text-sm text-emerald-700/80 flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4" />
                      Only shelter staff or admins can change request status.
                    </div>
                  )}
                </div>

                {/* Warning if pet missing */}
                {isPending && petMissing && (
                  <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-amber-800 text-sm flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    The pet linked to this request no longer exists. Approval is disabled.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function AnswerBlock({ title, text }) {
  return (
    <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
      <p className="text-xs uppercase tracking-wide text-emerald-700/70">{title}</p>
      <p className="mt-1 text-emerald-900">{text || "—"}</p>
    </div>
  );
}
