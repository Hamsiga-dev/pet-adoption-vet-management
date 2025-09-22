import { useEffect, useRef, useState } from "react";
import {
  PawPrint,
  Menu,
  X,
  ChevronDown,
  UserRound,
  LogOut,
  Search,
  PlusCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import api from "../config/api"; // Import the api instance

export default function Navbar() {
  // If `user` is null -> show Login/Sign up
  // const user = null;
  // Example when logged in:

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [user, setUser] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const isAuthenticated = !!user;

  // Close profile dropdown on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!menuRef.current || !buttonRef.current) return;
      const t = e.target;
      if (!menuRef.current.contains(t) && !buttonRef.current.contains(t)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuOpen]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Assuming the token is saved in localStorage
          },
        });
        setUser(response.data); // Set user data
      } catch (error) {
        console.error("Error fetching user data", error);
        setUser(null); // If error, set user to null
      } finally {
        setLoading(false); // Set loading to false after API call is complete
      }
    };

    fetchUserData();
  }, []);

  // Global Esc handler
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll when modal open
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  const links = [
    { label: "Home", href: "/" },
    { label: "Pets", href: "/dashboard" },
    { label: "About", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ];

  const isActive = (href) =>
    typeof window !== "undefined" && window.location.hash === href;

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout", {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      localStorage.removeItem("token"); // Remove token from localStorage
      setUser(null); // Clear user state
      alert("Logged out!");
      navigate("/login"); 
    } catch (error) {
      console.error("Error during logout", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching:", query);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    console.log("Review submitted:", data);
    form.reset();
    setIsOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200 px-5 py-2 md:px-8">
        {/* [logo] | [center nav] | [search + cta + auth] */}
        <div className="grid h-14 grid-cols-[auto_1fr_auto] items-center gap-3">
          {/* LEFT: Logo */}
          <Link to={"/"} className="inline-flex items-center gap-2 shrink-0">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <PawPrint className="h-6 w-6" />
            </span>
            <span className="text-[18px] md:text-[36px] font-garamond italic font-semibold tracking-tight text-gray-900 leading-none">
              Pawpal
              <span className="font-sriracha text-emerald-600 ml-0.5">+</span>
            </span>
          </Link>

          {/* CENTER: Nav links (centered) */}
          <nav className="hidden md:flex items-center justify-center gap-6">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.href}
                className={
                  "relative inline-flex items-center text-[18px] font-sriracha text-gray-600 transition hover:text-emerald-700 " +
                  (isActive(l.href)
                    ? "text-emerald-700 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-emerald-500"
                    : "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 hover:after:w-full after:transition-all after:duration-300")
                }
              >
                {l.label}
              </Link>
            ))}
          </nav>


          {/* RIGHT: Search + CTA + Auth/Profile */}
          <div className="flex items-center justify-end gap-2 md:gap-3">
            {/* CTA: Review (opens modal) */}
            <a
              href="#add-review"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(true);
              }}
              className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
            >
              <PlusCircle className="h-4 w-4" /> Review
            </a>

            {/* Desktop search */}
            <form
              onSubmit={handleSearch}
              className="relative hidden lg:flex items-center"
              role="search"
              aria-label="Site search"
            >
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search pets, shelters..."
                className="h-10 w-56 rounded-full border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-700 placeholder:text-gray-400 shadow-sm outline-none transition focus:w-72 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              />
              <span className="sr-only">Search</span>
            </form>

            {/* Auth area */}
            {!isAuthenticated ? (
              <div className="flex items-center gap-2">
                <a
                  href="/login"
                  className="inline-flex h-10 items-center rounded-full border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  Log in
                </a>
                <a
                  href="/signup"
                  className="inline-flex h-10 items-center rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  Sign up
                </a>
              </div>
            ) : (
              <div className="relative" ref={menuRef}>
                <button
                  ref={buttonRef}
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="group inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white pl-1 pr-3 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {avatarError ? (
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-200 text-emerald-700 text-xs font-bold">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  ) : (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      onError={() => setAvatarError(true)}
                      className="h-8 w-8 rounded-full ring-2 ring-emerald-500/40"
                    />
                  )}
                  <span className="hidden max-w-[10rem] truncate text-sm font-medium text-gray-700 md:block">
                    {user.name}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition ${menuOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <div
                  role="menu"
                  className={`absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg transition-all ${menuOpen
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-95 opacity-0"
                    }`}
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user?.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user?.email}
                    </p>
                  </div>
                  <hr className="my-1 border-gray-200" />
                  <Link
                    to={"/profile"}
                    role="menuitem"
                    className="flex h-10 items-center gap-2 rounded-lg px-3 text-sm text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                  >
                    <UserRound className="h-4 w-4" /> Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    role="menuitem"
                    className="mt-1 flex h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm text-red-600 hover:bg-red-50 active:bg-red-100"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              </div>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:bg-gray-50 active:scale-95 focus:outline-none focus:ring-2 focus:ring-emerald-500 md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden border-t border-gray-200 overflow-hidden transition-[max-height] duration-300 ${mobileOpen ? "max-h-96" : "max-h-0"
            }`}
        >
          <div className="space-y-3 py-3">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="relative" role="search">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search pets, shelters..."
                className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-700 placeholder:text-gray-400 shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              />
            </form>

            {/* Links */}
            <nav className="space-y-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-emerald-700"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Mobile auth / user */}
            {!isAuthenticated ? (
              <div className="flex items-center justify-end gap-2 px-1">
                <a
                  href="#login"
                  className="inline-flex h-10 items-center rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </a>
                <a
                  href="#signup"
                  className="inline-flex h-10 items-center rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign up
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3">
                {avatarError ? (
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-200 text-emerald-700 text-sm font-bold">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                ) : (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    onError={() => setAvatarError(true)}
                    className="h-10 w-10 rounded-full"
                  />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
                <a
                  href="#add-review"
                  className="ml-auto inline-flex h-9 items-center gap-1 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
                  onClick={() => setMobileOpen(false)}
                >
                  <PlusCircle className="h-4 w-4" /> Add Review
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              key="dialog"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-title"
            >
              <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow ring-1 ring-gray-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>

                <h3 id="review-title" className="mb-4 text-xl font-bold text-center">
                  Share Your Experience
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="w-full rounded border p-2"
                    required
                  />
                  <input
                    type="text"
                    name="role"
                    placeholder="Your Role (e.g., Dog Owner)"
                    className="w-full rounded border p-2"
                    required
                  />
                  <textarea
                    name="comment"
                    placeholder="Your Experience"
                    className="w-full rounded border p-2"
                    rows={4}
                    required
                  />
                  <select
                    name="rating"
                    className="w-full rounded border p-2"
                    defaultValue="5"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="w-full rounded bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}



