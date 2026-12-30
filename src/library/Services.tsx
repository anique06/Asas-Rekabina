const services = [
  {
    title: "Building construction",
    text: "ARB undertakes construction of building for different purposes: Residental buildings, Commercial buildings, Public facilitiess",
    images: ["/Building1.jpg", "/Building2.avif", "/Building3.jpg", "/Building4.jpeg"],
  },
  {
    title: "Civil engineering",
    text: `ARB provides construction of new civil engineering structures and improvement of existing structures, including:
Road construction and maintenance: Building new roads and repairing existing roads.
Bridge construction and maintenance: Building new bridges and repairing existing bridges.
Road furniture supply and installation: Streetlights, road reserve markers (RJ), signboards and other road furniture.
Electrical works: Installation of electrical cables and wiring.
Drainage and irrigation: Construction of systematic drainage and water drainage systems.
Slope stabilisation: Works to improve slope stability.
Earthworks: Cut-and-fill operations.
Soil investigation (SI): Investigation of ground and soil conditions.
Underground utility detection and mapping (UDM): Detecting and mapping underground utilities.`,
    images: ["/Civil1.jpeg", "/Civil2.jpeg", "/Civil3.jpg", "/Civil4.jpg"],
  },
  {
    title: "Supply services",
    text: `The profile identifies ARB as a construction and supply contractor. Its supply-related activities include supplying materials and equipment associated with its construction and civil engineering work, such as:
Road furniture.
Streetlights.
Road reserve markers.
Signboards.
The profile does not provide a separate comprehensive catalogue of all supply products, so I would avoid advertising additional product categories without confirmation.`,
    images: ["/supply1.jpeg", "/supply2.jpeg", "/supply3.jpeg", "/supply4.jpeg"],
  },
];

export default function Services() {
  return (
    <section id="services" className="mt-15 bg-white px-5 py-10 sm:px-10">
      <header className="grid gap-6 pb-12 md:grid-cols-2 md:items-end">
        <h2 className="font-serif text-5xl tracking-tight text-black sm:text-7xl">
          Services<span className="text-yellow-300">.</span>
        </h2>
        <p className="max-w-md text-black/70">
          We provide a wide range of construction and supply services to meet all
          your needs, across three main sectors.
        </p>
      </header>

      {services.map((service, i) => (
        <article
          key={service.title}
          className="grid gap-8 border-t border-gray-300 py-12 lg:grid-cols-12"
        >
          <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2" : ""}`}>
            <div className="mb-4 h-1 w-10 bg-yellow-300" />
            <h3 className="font-serif text-3xl text-black sm:text-4xl">{service.title}</h3>
            <p className="mt-4 max-w-sm leading-relaxed text-black/70">{service.text}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 lg:col-span-8">
            {service.images.map((src, n) => (
              <div
                key={src}
                className={`overflow-hidden ${n === 0 ? "col-span-3 aspect-video" : "aspect-square"}`}
              >
                <img
                  src={src}
                  alt={`${service.title} project ${n + 1}`}
                  className="h-full w-full object-cover rounded-xl transition duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}