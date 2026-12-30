import SurveyorImg from "../assets/contractor.jpg";

export default function Hero() {
  return (
    <div className="p-2">
      <section className="relative rounded-3xl flex min-h-[98svh] w-full items-end overflow-hidden bg-stone-900">
        <img
          src={SurveyorImg}
          alt="Surveyor at work on site"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Shade only the bottom, so the top of the photo stays clean */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative w-full px-5 pb-6 sm:px-10 sm:pb-10">
          <div className="flex flex-col gap-8 border-b border-white/30 pb-8 md:flex-row md:items-end md:justify-between">
            <h1 className="font-serif text-5xl font-normal leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Your vision,
              <br />
              our expertise.
            </h1>

            <div className="max-w-xs text-white">
              <p className="mb-5 text-base leading-relaxed text-white/80">
                Your plans, brought to life.
              </p>
              <div className="flex items-center gap-6 text-sm font-medium">
                <a
                  href="#services"
                  className="whitespace-nowrap rounded-3xl bg-white px-5 py-3 text-stone-900 transition-colors hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Request a survey
                </a>
                <a
                  href="#projects"
                  className="whitespace-nowrap underline decoration-white/40 underline-offset-8 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  View our work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
