import { motion } from "framer-motion";

const features = [
  {
    title: "Pet Adoption",
    desc: "Discover verified street dogs from shelters and rescues.",
    icon: (
      <svg className="h-5 w-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.343l-6.828-6.829a4 4 0 010-5.656z"/>
      </svg>
    )
  },
  {
    title: "Vet Appointments",
    desc: "Book, track, and get reminders for veterinary visits.",
    icon: (
      <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Medical Records",
    desc: "Digital health history: vaccinations, deworming, labs & notes.",
    icon: (
      <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-7 4h8M5 7h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z" />
      </svg>
    )
  },
  {
    title: "News & Articles",
    desc: "Admin-published updates to keep you informed on pet welfare.",
    icon: (
      <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-4H5m14 8H5m2 4h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  }
];

export default function Features() {
  return (
    <section id="features" className="bg-emerald-50 py-16 md:py-20 px-3 sm:px-4">
      <div className="mx-auto w-full max-w-7xl">
        <h3 className="mb-2 text-center text-3xl md:text-4xl font-bold text-slate-900">
          Our Features
        </h3>
        <p className="mx-auto mb-10 max-w-2xl text-center text-slate-600">
          Everything you need—from finding the right pet to managing lifelong care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              className="h-full rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-emerald-300"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50">
                  {feature.icon}
                </span>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">{feature.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{feature.desc}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
