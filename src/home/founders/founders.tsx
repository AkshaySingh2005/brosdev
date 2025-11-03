import { BackgroundGradient } from "@/components/ui/background-gradient";

const Founders = () => {
  const mission =
    "Meet the minds behind Bros Developer and learn about our vision for the future of web development . ";

  return (
    <div>
      <div>
        <h2 className="pb-6 text-center font-extrabold text-gray-900 text-3xl sm:text-4xl md:text-5xl dark:text-white">
          What Our Founders Say
        </h2>

        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-56">
          <div className="mx-auto max-w-4xl rounded-2xl border border-gray-400 bg-white/80 md:bg-white/70 backdrop-blur p-4 sm:p-5 md:p-6 lg:p-7 shadow-xl mb-8 sm:mb-10">
            <p className="text-gray-950 text-sm sm:text-base md:text-lg leading-relaxed text-center sm:text-left">
              {mission}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-26">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Vetrivel */}
          <BackgroundGradient className="rounded-[22px]  bg-white dark:bg-zinc-900">
            <article className="h-full rounded-3xl border border-gray-200 bg-white shadow-sm p-5 sm:p-6 md:p-7 dark:border-white/10 dark:bg-neutral-900">
              <header className="flex items-center gap-4">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 ring-2 ring-white dark:ring-neutral-800 flex items-center justify-center text-white text-xl sm:text-2xl font-extrabold select-none">
                  V
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
                    Vetrivel
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-neutral-300">
                    Founder & Design Lead
                  </p>
                </div>
              </header>

              <blockquote className="mt-4 sm:mt-5">
                <p className="text-gray-800 dark:text-neutral-200 text-sm sm:text-base leading-relaxed">
                  We&apos;re not just building websites; we&apos;re crafting
                  digital experiences that combine cutting-edge AI technology
                  with flawless execution. Every line of code is written with
                  precision and purpose.
                </p>
              </blockquote>
            </article>
          </BackgroundGradient>

          {/* Namachiayan */}
          <BackgroundGradient className="rounded-[22px]  bg-white dark:bg-zinc-900">
            <article className="h-full rounded-3xl border border-gray-200 bg-white shadow-sm p-5 sm:p-6 md:p-7 dark:border-white/10 dark:bg-neutral-900">
              <header className="flex items-center gap-4">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 ring-2 ring-white dark:ring-neutral-800 flex items-center justify-center text-white text-xl sm:text-2xl font-extrabold select-none">
                  N
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
                    Namachiayan
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-neutral-300">
                    Co-Founder & Lead Developer
                  </p>
                </div>
              </header>

              <blockquote className="mt-4 sm:mt-5">
                <p className="text-gray-800 dark:text-neutral-200 text-sm sm:text-base leading-relaxed">
                  We&apos;re not just building websites; we&apos;re crafting
                  digital experiences that combine cutting-edge AI technology
                  with flawless execution. Every line of code is written with
                  precision and purpose.
                </p>
              </blockquote>
            </article>
          </BackgroundGradient>
        </div>
      </div>
    </div>
  );
};

export default Founders;
