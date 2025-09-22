import { motion } from "framer-motion";
import Lottie from "react-lottie-player";
import dogAnimation from "../../assets/animations/dog.json";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white min-h-[82vh] md:min-h-[88vh]"
    >
      {/* Angled accent background (kept inside overflow-hidden) */}
      <div className="pointer-events-none absolute -top-56 -right-64 h-[1200px] w-[1200px] rotate-[-24deg]">
        <div className="absolute inset-0 rounded-[48px] border border-emerald-100/50 bg-gradient-to-tr from-emerald-50 via-teal-50 to-white shadow-[0_10px_40px_-12px_rgba(16,185,129,0.25)]" />
        <div className="absolute bottom-16 left-1/3 h-96 w-96 rounded-full bg-emerald-100/30 blur-3xl" />
        <div className="absolute right-1/4 top-24 h-72 w-72 rounded-full bg-teal-100/30 blur-3xl" />
      </div>

      {/* Container with thin side gap, aligned with navbar */}
      <div className="relative mx-auto w-full max-w-7xl px-3 sm:px-4">
        {/* Grid: remove extra padding that caused horizontal drift */}
        <div className="grid items-center gap-8 py-10 md:py-12 lg:grid-cols-12 lg:gap-20">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Smarter adoption. Complete care.
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Meet Your Next Best Friend
              <span className="block text-emerald-600">with Confidence</span>
            </h1>

            <p className="mt-3 mx-auto max-w-xl text-base leading-relaxed text-slate-600 lg:mx-0 sm:text-lg">
              Pawpal+ matches you with the right pet and keeps every health record, reminder, and appointment in one place.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <motion.button
                type="button"
                aria-label="Start matching"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white shadow-md transition-all hover:bg-emerald-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 focus-visible:ring-offset-2"
              >
                Start Matching
                <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.button>

              <motion.button
                type="button"
                aria-label="Take the Adoption Test"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-medium text-slate-800 shadow-sm transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/30 focus-visible:ring-offset-2"
              >
                Adoption Test
                <svg className="ml-2 h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M9 8h6M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </motion.button>
            </div>

            {/* Trust points */}
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-slate-600 lg:justify-start">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-3.5 w-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0L3.293 10.7A1 1 0 114.707 9.3l2.293 2.293L15.293 5.3a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                Verified shelters
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-emerald-100">
                  <svg className="h-3.5 w-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                24/7 support
              </div>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Back plate */}
              <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-emerald-100 via-teal-100 to-white blur-xl" />

              <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
                {/* Header strip */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-medium text-slate-500">Live preview</span>
                  </div>
                  <span className="text-xs text-slate-400">Pawpal+</span>
                </div>

                {/* Circular Lottie with animated ring */}
                <div className="mx-auto flex items-center justify-center">
                  <div className="relative">
                    <motion.div
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                      className="absolute -inset-3 rounded-full border-2 border-dashed border-emerald-200/70"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-200 to-teal-200 blur-lg" />
                    <div className="relative grid place-items-center rounded-full bg-white p-2 shadow-inner">
                      <div className="rounded-full border-4 border-emerald-100 p-2">
                        <div className="rounded-full border border-slate-200 p-2">
                          <div className="h-60 w-60 overflow-hidden rounded-full bg-slate-50">
                            <Lottie loop animationData={dogAnimation} play className="w-full" style={{ height: 240 }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chips */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                    <div className="font-semibold text-slate-800">AI Match</div>
                    <div className="text-xs text-slate-500">Personality & lifestyle fit</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                    <div className="font-semibold text-slate-800">Health Hub</div>
                    <div className="text-xs text-slate-500">Records & reminders</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mx-auto mt-2 grid w-full max-w-4xl grid-cols-3 overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm divide-x divide-slate-200"
        >
          <div className="p-4">
            <div className="flex items-center justify-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50">
                <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0L3.293 10.7A1 1 0 114.707 9.3l2.293 2.293L15.293 5.3a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <div className="text-2xl font-bold text-slate-900">3,200+</div>
            </div>
            <div className="text-xs font-medium text-slate-500">Successful adoptions</div>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50">
                <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div className="text-2xl font-bold text-slate-900">99.4%</div>
            </div>
            <div className="text-xs font-medium text-slate-500">Happy matches</div>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50">
                <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                </svg>
              </span>
              <div className="text-2xl font-bold text-slate-900">
                <span className="tabular-nums">12h</span>
              </div>
            </div>
            <div className="text-xs font-medium text-slate-500">Avg. approval time</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
