import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="px-3 sm:px-4 py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Top: Mission + Visual */}
        <div className="grid items-center gap-y-12 gap-x-12 lg:grid-cols-12">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium mb-3">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 mr-2" />
              Our Mission
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Pawpal+ is a platform to adopt street dogs and manage their care
            </h2>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We connect caring adopters with dogs that need homes, and give everyone involved—adopters, volunteers, shelter owners, and veterinarians—the tools to collaborate. From discovery to adoption to lifelong care, Pawpal+ keeps medical records, reminders, and services in one place.
            </p>

            {/* Key points */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 rounded-xl border border-emerald-300 bg-slate-50 p-4">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none">
                    <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-slate-900">Adopt street dogs</div>
                  <p className="text-sm text-slate-600">Discover verified dogs from shelters and rescues.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-emerald-300 bg-slate-50 p-4">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none">
                    <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-slate-900">Medical records & reminders</div>
                  <p className="text-sm text-slate-600">Track vaccinations, deworming, and appointments digitally.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-emerald-300 bg-slate-50 p-4">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none">
                    <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M20 13V7a2 2 0 00-2-2h-2M4 7v6m0 0v6a2 2 0 002 2h12a2 2 0 002-2v-6M4 13h16" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-slate-900">Volunteer marketplace</div>
                  <p className="text-sm text-slate-600">Enable paid or unpaid services from compassionate volunteers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-emerald-300 bg-slate-50 p-4">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none">
                    <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-slate-900">For shelters & vets</div>
                  <p className="text-sm text-slate-600">Shelter owners and veterinarians list services and manage cases.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex justify-center lg:justify-end w-full"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-100 via-teal-100 to-transparent blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop"
                alt="Street dog adoption"
                loading="lazy"
                className="relative block w-full h-auto rounded-2xl shadow-xl border border-slate-200 object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Roles */}
        <div className="mt-14">
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-5">Who uses Pawpal+</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {[
              {
                title: "Adopters",
                desc: "Find and adopt verified dogs, keep lifelong health records.",
                icon: (
                  <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.343l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                ),
              },
              {
                title: "Volunteers",
                desc: "Offer paid or unpaid services: fostering, transport, on-ground help.",
                icon: (
                  <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M5 7v10a2 2 0 002 2h10a2 2 0 002-2V7" />
                  </svg>
                ),
              },
              {
                title: "Shelter Owners",
                desc: "List dogs, manage adoptions, coordinate with volunteers and vets.",
                icon: (
                  <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10l9-7 9 7v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8z" />
                  </svg>
                ),
              },
              {
                title: "Veterinarians",
                desc: "Provide consultations, update records, and schedule appointments.",
                icon: (
                  <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3M3 11h18M5 19h14a2 2 0 002-2v-6H3v6a2 2 0 002 2z" />
                  </svg>
                ),
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx, duration: 0.4 }}
                className="rounded-xl border border-emerald-300 bg-slate-50 p-4 shadow-sm h-full"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-100">
                    {item.icon}
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900">{item.title}</div>
                    <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-emerald-300 bg-slate-50 overflow-hidden text-center divide-y sm:divide-y-0 sm:divide-x divide-emerald-300"
        >
          <div className="p-4">
            <div className="text-2xl font-bold text-slate-900">1,200+</div>
            <div className="text-xs font-medium text-slate-500">Registered volunteers</div>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-slate-900">80+</div>
            <div className="text-xs font-medium text-slate-500">Partner shelters</div>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-slate-900">10k+</div>
            <div className="text-xs font-medium text-slate-500">Records managed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
