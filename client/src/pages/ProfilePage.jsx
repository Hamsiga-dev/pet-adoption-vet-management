import { motion } from "framer-motion";
import {
  Pencil,
  ClipboardList,
  CalendarCheck,
  Stethoscope,
  ListChecks,
  PawPrint,
  Mail,
  UserRound,
  Shield,
} from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import api from "../config/api";
import { useEffect, useState } from "react";

// export default function ProfilePage() {
//   const [user, setUser] = useState(null);
//   const [userPets, setUserPets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ----- Routes -----
//   const routes = {
//     editProfile: "/profile/edit",
//     manageAdoptions: "/adoptions",
//     manageReports: "/medical-records",
//     manageAppointments: "/appointments",
//     managePetlist: "/shelter/pets",
//     petList: "/myPets",
//   };

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         // Fetch user data with token in the Authorization header
//         const userResponse = await api.get("/users/profile", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setUser(userResponse.data);

//         // Fetch user's pets with token in the Authorization header
//         const petsResponse = await api.get(`/adoptPets/mypets/${userResponse.data._id}`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setUserPets(petsResponse.data);

//         setLoading(false);
//       } catch (error) {
//         console.error(error);
//         setLoading(false);
//       }
//     };

//     fetchUserData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="w-16 h-16 border-8 border-t-8 border-transparent border-solid rounded-full animate-spin border-t-green-700"></div>
//       </div>
//     );
//   }

//   // ----- Role helpers -----
//   const role = user.role;
//   const isVet = role === "veterinarian";
//   const isShelter = role === "shelter_staff";
//   const isAdmin = role === "admin"; // same actions as 'user' here

//   const roleLabel =
//     {
//       user: "User",
//       veterinarian: "Veterinarian",
//       shelter_staff: "Shelter Staff",
//       admin: "Admin",
//     }[role] || "User";

//   // Format joinedAt (createdAt) date
//   const formattedJoinedAt = new Date(user.createdAt).toLocaleDateString();

//   return (
//     <>
//       <Navbar />

//       {/* ===== Profile Page ===== */}
//       <section className="bg-white py-10 md:py-12">
//         <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
//           <div className="relative overflow-hidden rounded-2xl border border-emerald-300 bg-gray-50 shadow-sm">
//             {/* Thin top accent line instead of big ribbon */}
//             <div className="h-2 w-full bg-gradient-to-r from-emerald-500/70 via-emerald-400/60 to-teal-400/60" />

//             <div className="px-4 py-6 sm:px-6">
//               <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
//                 {/* Avatar with subtle emerald ring */}
//                 <span className="relative inline-block shrink-0">
//                   <img
//                     src={user.avatar}
//                     alt={user.name}
//                     className="h-24 w-24 rounded-full object-cover ring-2 ring-emerald-300/60"
//                   />
//                 </span>

//                 {/* Name + badges */}
//                 <div className="min-w-0">
//                   <div className="flex items-center justify-center gap-2 sm:justify-start">
//                     <UserRound className="h-5 w-5 text-emerald-700" />
//                     <h1 className="truncate text-2xl font-bold text-slate-900">
//                       {user.name}
//                     </h1>
//                   </div>

//                   <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
//                     <RolePill role={role} label={roleLabel} isAdmin={isAdmin} />
//                     <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
//                       <PawPrint className="h-3.5 w-3.5" />
//                       Member since {formattedJoinedAt}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Actions (auto-fit so alignment stays tidy) */}
//               <div className="mt-6 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
//                 <ActionButton
//                   href={routes.editProfile}
//                   icon={<Pencil className="h-4 w-4" />}
//                   label="Edit Profile"
//                 />
//                 {isVet && (
//                   <ActionButton
//                     href={routes.manageAppointments}
//                     icon={
//                       <span className="flex items-center gap-1">
//                         <Stethoscope className="h-4 w-4" />
//                       </span>
//                     }
//                     label="Manage Appointments"
//                   />
//                 )}
//                 {isVet && (
//                   <ActionButton
//                     href={`/medical-records/${user._id}`}
//                     icon={
//                       <span className="flex items-center gap-1">
//                         <ClipboardList className="h-4 w-4" />
//                       </span>
//                     }
//                     label="Manage Reports"
//                   />
//                 )}
//                 {isShelter && (
//                   <ActionButton
//                     href={routes.managePetlist}
//                     icon={<ListChecks className="h-4 w-4" />}
//                     label="Manage Petlist"
//                   />
//                 )}
//                 <ActionButton
//                   href={routes.manageAdoptions}
//                   icon={<ClipboardList className="h-4 w-4" />}
//                   label="Manage Adoption Requests"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* ===== Content ===== */}
//           <div className="mt-8 grid gap-6 lg:grid-cols-12">
//             {/* User details (tab ribbon, centered) */}
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//               className="relative rounded-2xl border border-emerald-500 bg-gray-50 p-6 pt-14 shadow-sm lg:col-span-5"
//             >
//               <HeaderRibbon text="User Details" icon={<UserRound className="h-4 w-4" />} />
//               <dl className="mt-4 grid grid-cols-1 items-baseline gap-x-4 gap-y-2 sm:[grid-template-columns:max-content_1fr]">
//                 <DetailRow label="Full Name" value={user.name} />
//                 <DetailRow label="Email" value={user.email} />
//                 {/* Removed Phone and Location */}
//                 <DetailRow label="Role" value={roleLabel} />
//                 <DetailRow label="Joined" value={formattedJoinedAt} />
//               </dl>
//             </motion.div>

//             {/* My Pets (tab ribbon, centered) */}
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3, delay: 0.05 }}
//               className="relative rounded-2xl border border-emerald-500 bg-gray-50 p-6 pt-14 shadow-sm lg:col-span-7"
//             >
//               <HeaderRibbon text="My Adopted Pets" icon={<PawPrint className="h-4 w-4" />} />

//               {userPets.length === 0 ? (
//                 <p className="mt-6 text-sm text-slate-600">You don’t have any pets listed yet.</p>
//               ) : (
//                 <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
//                   {userPets.map((pet) => (
//                     <li
//                       key={pet._id || pet.id}
//                       className="flex items-center gap-4 rounded-xl border border-slate-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//                     >
//                       <span className="relative inline-block shrink-0">
//                         <img
//                           src={pet.image}
//                           alt={pet.petName || pet.name}
//                           className="relative h-20 w-20 rounded-full object-cover ring-2 ring-emerald-300/60"
//                         />
//                       </span>

//                       <div className="min-w-0">
//                         <div className="flex items-center gap-2">
//                           <h3 className="truncate text-base font-semibold text-slate-900">
//                             {pet.petName || pet.name}
//                           </h3>
//                           {pet.breed && (
//                             <span className="truncate rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
//                               {pet.breed}
//                             </span>
//                           )}
//                         </div>
//                         <p className="mt-1 text-sm text-slate-600">
//                           {[pet.age, pet.sex, pet.weight].filter(Boolean).join(" • ")}
//                         </p>
//                         {/* {pet.blurb && (
//                           <p className="mt-1 overflow-hidden text-ellipsis text-sm text-slate-600">
//                             {pet.blurb}
//                           </p>
//                         )} */}
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}

//               {userPets.length !== 0 && (
//                 <div className="flex items-center justify-between gap-3 mt-8">
//                   <Link
//                     to="/myAdoptedPets"
//                     className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm transition hover:bg-emerald-50"
//                   >
//                     View more
//                   </Link>
//                 </div>
//               )}
//             </motion.div>

//           </div>
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// }

/* ------------ Helpers ------------ */

function ActionButton({ href, icon, label }) {
  return (
    <Link
      to={href}
      className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-200/70 bg-white px-4 text-sm font-medium text-emerald-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
        {icon}
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}

function DetailRow({ label, value }) {
  return (
    <>
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </dt>
      <dd className="text-sm text-slate-800">{value || "-"}</dd>
    </>
  );
}

function RolePill({ role, label, isAdmin }) {
  const base =
    "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium border bg-white";
  const tone =
    role === "veterinarian" || role === "shelter_staff"
      ? "border-emerald-300 text-emerald-800"
      : "border-emerald-200 text-emerald-700";
  return (
    <span
      className={`${base} ${tone}`}
      title={isAdmin ? "Admin has a separate dashboard" : undefined}
    >
      {isAdmin ? (
        <Shield className="h-3.5 w-3.5 text-emerald-700" />
      ) : (
        <PawPrint className="h-3.5 w-3.5 text-emerald-700" />
      )}
      {label}
    </span>
  );
}

/** Centered tab ribbon that keeps title visible and doesn't overlap content */
function HeaderRibbon({ text, icon }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
      <div className="relative inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-1.5 text-white shadow-lg ring-1 ring-emerald-700/40">
        <span className="text-[12px] font-semibold tracking-wide">{text}</span>
        <span className="opacity-90">{icon}</span>
      </div>
    </div>
  );
}



export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [userPets, setUserPets] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ----- Routes -----
  const routes = {
    editProfile: "/profile/edit",
    manageAdoptions: "/adoptions",
    manageReports: "/medical-records",
    manageAppointments: "/appointments",
    managePetlist: "/shelter/pets",
    petList: "/myPets",
    vetPatients: "/patients",
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userResponse = await api.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const u = userResponse.data;
        setUser(u);

        if (u.role === "veterinarian") {
          const res = await api.get(`/vetPets/mypets/${u._id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setPatients(res.data || []);
        } else {
          const petsResponse = await api.get(`/adoptPets/mypets/${u._id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUserPets(petsResponse.data || []);
        }
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-16 h-16 border-8 border-t-8 border-transparent border-solid rounded-full animate-spin border-t-green-700"></div>
      </div>
    );
  }

  const role = user.role;
  const isVet = role === "veterinarian";
  const isShelter = role === "shelter_staff";
  const isAdmin = role === "admin";

  const roleLabel =
    {
      user: "User",
      veterinarian: "Veterinarian",
      shelter_staff: "Shelter Staff",
      admin: "Admin",
    }[role] || "User";

  const formattedJoinedAt = new Date(user.createdAt).toLocaleDateString();

  return (
    // ⬇️ 1️⃣ Make full-page flex column layout
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      {/* Main content expands to push footer down */}
      <main className="flex-1">
        <section className="py-10 md:py-12">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
            {/* ===== Profile Card ===== */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-300 bg-gray-50 shadow-sm">
              <div className="h-2 w-full bg-gradient-to-r from-emerald-500/70 via-emerald-400/60 to-teal-400/60" />

              <div className="px-4 py-6 sm:px-6">
                {/* Header */}
                <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
                  <span className="relative inline-block shrink-0">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-24 w-24 rounded-full object-cover ring-2 ring-emerald-300/60"
                    />
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      <UserRound className="h-5 w-5 text-emerald-700" />
                      <h1 className="truncate text-2xl font-bold text-slate-900">
                        {user.name}
                      </h1>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                      <RolePill role={role} label={roleLabel} isAdmin={isAdmin} />
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        <PawPrint className="h-3.5 w-3.5" />
                        Member since {formattedJoinedAt}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
                  <ActionButton
                    href={routes.editProfile}
                    icon={<Pencil className="h-4 w-4" />}
                    label="Edit Profile"
                  />
                  {isVet && (
                    <ActionButton
                      href={routes.manageAppointments}
                      icon={<Stethoscope className="h-4 w-4" />}
                      label="Manage Appointments"
                    />
                  )}
                  {isVet && (
                    <ActionButton
                      href={`/medical-records/${user._id}`}
                      icon={<ClipboardList className="h-4 w-4" />}
                      label="Manage Reports"
                    />
                  )}
                  {isShelter && (
                    <ActionButton
                      href={routes.managePetlist}
                      icon={<ListChecks className="h-4 w-4" />}
                      label="Manage Petlist"
                    />
                  )}
                  <ActionButton
                    href={routes.manageAdoptions}
                    icon={<ClipboardList className="h-4 w-4" />}
                    label="Manage Adoption Requests"
                  />
                </div>
              </div>
            </div>

            {/* ===== Content ===== */}
            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              {/* User Details */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl border border-emerald-500 bg-gray-50 p-6 pt-14 shadow-sm lg:col-span-5"
              >
                <HeaderRibbon text="User Details" icon={<UserRound className="h-4 w-4" />} />
                <dl className="mt-4 grid grid-cols-1 items-baseline gap-x-4 gap-y-2 sm:[grid-template-columns:max-content_1fr]">
                  <DetailRow label="Full Name" value={user.name} />
                  <DetailRow label="Email" value={user.email} />
                  <DetailRow label="Role" value={roleLabel} />
                  <DetailRow label="Joined" value={formattedJoinedAt} />
                </dl>
              </motion.div>

              {/* Vet or User pets */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="relative rounded-2xl border border-emerald-500 bg-gray-50 p-6 pt-14 shadow-sm lg:col-span-7"
              >
                {isVet ? (
                  <>
                    <HeaderRibbon
                      text="My Current Patients (Pets)"
                      icon={<Stethoscope className="h-4 w-4" />}
                    />
                    {patients.length === 0 ? (
                      <p className="mt-6 text-sm text-slate-600">
                        No active patients yet.
                        <Link
                          to="/addVetPet"
                          className="ml-2 inline-block rounded-full bg-emerald-700 px-4 py-2 text-white text-xs font-medium shadow-sm hover:bg-emerald-800 transition"
                        >
                          + ADD PATIENT
                        </Link>
                      </p>
                    ) : (
                      <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {patients.slice(0, 4).map((pet) => (
                          <li
                            key={pet._id || pet.id}
                            className="flex items-center gap-4 rounded-xl border border-slate-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                          >
                            <img
                              src={pet.image}
                              alt={pet.petName || pet.name}
                              className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-300/60"
                            />
                            <div className="min-w-0">
                              <h3 className="truncate text-base font-semibold text-slate-900">
                                {pet.petName || pet.name}
                              </h3>
                              <p className="mt-1 text-sm text-slate-600">
                                {[pet.age, pet.sex, pet.weight].filter(Boolean).join(" • ")}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                    {patients.length > 0 && (
                      <div className="flex justify-end mt-6">
                        <Link
                          to={`/myvetPets`}
                          className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                        >
                          View more
                        </Link>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <HeaderRibbon text="My Adopted Pets" icon={<PawPrint className="h-4 w-4" />} />
                    {userPets.length === 0 ? (
                      <p className="mt-6 text-sm text-slate-600">
                        You don’t have any pets listed yet.
                        <Link
                          to="/addAdoptPet"
                          className="ml-2 inline-block rounded-full bg-emerald-700 px-4 py-2 text-white text-xs font-medium shadow-sm hover:bg-emerald-800 transition"
                        >
                          + ADD PET
                        </Link>
                      </p>

                    ) : (
                      <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {userPets.map((pet) => (
                          <li
                            key={pet._id || pet.id}
                            className="flex items-center gap-4 rounded-xl border border-slate-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                          >
                            <img
                              src={pet.image}
                              alt={pet.petName || pet.name}
                              className="h-20 w-20 rounded-full object-cover ring-2 ring-emerald-300/60"
                            />
                            <div className="min-w-0">
                              <h3 className="truncate text-base font-semibold text-slate-900">
                                {pet.petName || pet.name}
                              </h3>
                              <p className="mt-1 text-sm text-slate-600">
                                {[pet.age, pet.sex, pet.weight].filter(Boolean).join(" • ")}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                    {userPets.length > 0 && (
                      <div className="flex justify-end mt-6">
                        <Link
                          to="/myAdoptedPets"
                          className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                        >
                          View more
                        </Link>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ⬇️ 2️⃣ Footer will always stay at bottom */}
      <Footer />
    </div>
  );
}

