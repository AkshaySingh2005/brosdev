import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-12">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-4xl  sm:text-5xl md:text-6xl font-extrabold  text-gray-900">
            <span>Premier </span>
            <PointerHighlight rectangleClassName="bg-neutral-200 dark:bg-neutral-700 border-neutral-300 dark:border-neutral-600">
              <span className="relative z-10 p-2">AI-Powered</span>
            </PointerHighlight>
            <span> Digital Solutions</span>
          </h1>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            <div className="rounded-2xl border border-gray-400 bg-white/70 backdrop-blur p-4 sm:p-5 shadow-xl">
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed ">
                At BrosDeveloper, we create cutting-edge digital experiences
                that don't just attract visitors they create lasting customer
                relationships through intelligent, personalized interactions .
              </p>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-8"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
          >
            <button className="px-4 py-2 rounded-full border border-black bg-white hover:bg-gray-100 text-gray-900 text-lg font-medium shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
              Get Started
            </button>
            <button className="px-4 py-2 rounded-full border border-black bg-white hover:bg-gray-100 text-gray-900 text-lg font-medium shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
              View Portfolio
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Image Card */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <div className="relative group rounded-3xl border border-gray-200 bg-white overflow-hidden shadow-lg">
            {/* Subtle background glow */}
            <div className="pointer-events-none absolute -inset-20 bg-gradient-to-tr from-indigo-200 via-fuchsia-200 to-emerald-200 opacity-40 blur-3xl" />

            {/* Media area */}
            <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop"
                alt="AI-powered analytics dashboard"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Bottom caption bar */}
            <div className="relative border-t border-gray-200 bg-white px-4 sm:px-5 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    Intelligent Product Experiences
                  </p>
                  <p className="text-xs text-gray-600 truncate">
                    ML-powered insights, real-time personalization, and robust
                    foundations.
                  </p>
                </div>
                <a
                  href="#solutions"
                  className="shrink-0 inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-900 hover:bg-gray-50"
                >
                  Explore
                </a>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-transparent group-hover:ring-gray-300 transition"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
