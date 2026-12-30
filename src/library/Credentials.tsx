import {
  Award,
  Building2,
  CircleCheck,
  Zap,
  ArrowUpRight,
} from "lucide-react";

const credentials = [
  {
    icon: Award,
    title: "CIDB",
    text: "Grade G4 registration covering Building (B), Civil Engineering (CE), and Mechanical & Electrical (ME).",
  },
  {
    icon: Building2,
    title: "MOF",
    text: "Registered with the Ministry of Finance, demonstrating our eligibility for government-related procurement.",
  },
  {
    icon: CircleCheck,
    title: "Bumiputera",
    text: "Company and CIDB status certification, reflecting our recognised Bumiputera registration.",
  },
  {
    icon: Zap,
    title: "TNB",
    text: "Registered TNB vendor with Bumiputera vendor status.",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="bg-white px-5 py-16 sm:py-20">

      {/* Heading */}
      <h2 className="font-serif italic text-center font-normal leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-7xl">
        Recognised. Registered. Qualified.
      </h2>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-gray-600 sm:text-base">
        Our registrations and certifications reflect our commitment to
        professional standards, industry compliance and responsible
        project delivery.
      </p>

      {/* Credential Cards */}
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 p-2 sm:grid-cols-2">

        {credentials.map(({ icon: Icon, title, text }, index) => (
          <article
            key={title}
            className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 text-left transition duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl motion-reduce:transition-none sm:p-8"
          >

            {/* Expanding yellow background */}
            <div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-yellow-50 transition-transform duration-700 group-hover:scale-[7] motion-reduce:transition-none" />

            <div className="relative">

              {/* Number and Icon */}
              <div className="flex items-center justify-between">
                <span className="text-5xl font-bold text-black/65">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-yellow-600 transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <h3 className="mt-8 font-serif text-2xl font-semibold text-black">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {text}
              </p>

              {/* Bottom decorative line */}
              <div className="mt-7 h-[2px] w-10 bg-yellow-500 transition-all duration-500 group-hover:w-20" />

            </div>
          </article>
        ))}

      </div>

      {/* Supporting Documents */}
      <div className="mx-auto mt-12 max-w-5xl border-t border-gray-200 px-4 pt-10 text-center">

        <h3 className="font-serif text-2xl italic text-black sm:text-3xl">
          Supporting Documents.
        </h3>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-600">
          Explore our registration certificates and competency documents
          for further verification.
        </p>

        <a
          href="/certificates.pdf"
          target="_blank"
          rel="noreferrer"
          className="group mt-6 inline-flex items-center gap-2 border-b border-yellow-500 pb-1 text-sm font-semibold text-black transition-all duration-300 hover:gap-4 hover:text-yellow-700"
        >
          View Certificates
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>

      </div>

    </section>
  );
}