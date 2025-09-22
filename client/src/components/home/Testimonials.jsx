import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  { name: "Alice", comment: "Adopting my dog was so easy with Pawpal+! ...", role: "Dog Owner", rating: 5 },
  { name: "John", comment: "Scheduling vet appointments has never been simpler...", role: "Cat Owner", rating: 4 },
  { name: "Emma", comment: "Love the community articles for pet care tips...", role: "Rabbit Owner", rating: 5 },
];

// Star rating component
const StarRating = ({ rating }) => (
  <div className="mb-3 flex justify-center">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`h-5 w-5 ${i < rating ? "text-amber-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// User avatar with initials
const UserAvatar = ({ name }) => {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-lg font-semibold text-white">
      {initials}
    </div>
  );
};

export default function Testimonials() {
  const [isOpen, setIsOpen] = useState(false);

  // Esc to close + lock body scroll when modal open
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.classList.toggle("overflow-hidden", isOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    console.log("User Experience Submitted:", data);
    setIsOpen(false);
  };

  return (
    <section id="testimonials" className="bg-gradient-to-br from-emerald-50 to-cyan-50 py-16 md:py-20 px-3 sm:px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          className="mb-12 text-center md:mb-16"
        >
          <h3 className="mb-3 text-3xl font-bold text-gray-800 md:text-4xl">What Pet Owners Say</h3>
          <p className="mx-auto max-w-2xl text-gray-600">
            Hear from our community of pet lovers who have experienced the Pawpal+ difference.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              whileHover={{ y: -5 }}
              className="flex h-full flex-col rounded-xl border border-emerald-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <StarRating rating={t.rating} />
              <p className="mb-6 flex-grow text-center text-gray-700">"{t.comment}"</p>
              <div className="mt-auto">
                <UserAvatar name={t.name} />
                <h4 className="text-center font-semibold text-gray-800">{t.name}</h4>
                <p className="text-center text-sm text-emerald-600">{t.role}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Share Your Experience Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => setIsOpen(true)}
            className="rounded-full bg-emerald-600 px-8 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700"
          >
            Share Your Experience
          </button>
        </motion.div>

        {/* Popup Modal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                key="dialog"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
                role="dialog"
                aria-modal="true"
                aria-labelledby="testimonial-title"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button (visible + accessible) */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow ring-1 ring-gray-200 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  aria-label="Close"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6l-12 12" />
                  </svg>
                </button>

                <h3 id="testimonial-title" className="mb-4 text-center text-xl font-bold">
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
                  <select name="rating" className="w-full rounded border p-2" defaultValue="5">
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
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
