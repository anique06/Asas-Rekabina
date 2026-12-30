import AboutUs1 from "../assets/AboutUs1.jpeg";
import AboutUs2 from "../assets/AboutUs2.jpeg";

const objectives: string[] = [
  "To become a construction and supply company driven by the latest technology to meet client needs and satisfaction within the stipulated time and budget",
  "To support the government's call to increase Bumiputera particiation in the business and construction sectors ",
  "To apply our existing experience and specialized expertise through continuous training and consistent work quality in developig a delicated, commited, and highly skilled generation",
];

export default function AboutUs() {
  return (
    <>
    <div id="about" className="p-2 mt-15">
      <section className="relative rounded-3xl flex min-h-[98svh] w-full overflow-hidden ">
        <div className="relative w-full px-5 pb-6 sm:px-10 sm:pb-10">
          <h2 className="font-serif text-4xl font-normal leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-7xl">
            Get to know us better.
          </h2>
          <div className="grid grid-cols-2 gap-4 pb-15">
            <p className="mt-10 ml-15 self-center italic text-lg text-black/80">
              "ARB consists of Bumiputera staff in the professional and
              semi-professional groups who have extensive experience in the
              fields of building construction and civil engineering."
            </p>
            <img
  src={AboutUs1}
  alt="About Us 1"
  className="w-full mt-10 justify-self-end max-w-140 aspect-[3/1] object-cover self-start rounded-xl "
/>
<img
  src={AboutUs2}
  alt="About Us 2"
  className="w-full mt-5 justify-self-end max-w-140 aspect-[3/2] object-cover self-start rounded-xl "
/>
            <p className="mt-10 ml-15 self-center  text-2xl text-black">
              ARB will always prioritize affordability,productivity, and work quality in completing every assigned project.
            </p>
          </div>

          <section className="p-5">
            <h2 className="font-serif italic text-center font-normal leading-[0.95] tracking-tight text-black sm:text-4xl lg:text-5xl">
            Our Objectives.
          </h2>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-6 md:grid-cols-3">
      {objectives.map((objective, index) => (
        <article
          key={index}
          className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-left transition duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl motion-reduce:transition-none"
        >
          <div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-yellow-50 transition-transform duration-700 group-hover:scale-[7] motion-reduce:transition-none" />

          <div className="relative">
            <span className="block text-6xl font-bold text-black/65">
              {index + 1}
            </span>
            <p className="mt-6 text-base leading-relaxed text-gray-700">
              {objective}
            </p>
          </div>
        </article>
      ))}
    </div>
          </section>
          
        </div>


      </section>
    
</div>
<div className="relative flex h-96 w-full items-center justify-center px-3">
  <div className="absolute inset-0 bg-[url('/AboutUs3.jpg')] bg-cover bg-center mask-t-from-50%" />

  <figure className="relative max-w-2xl rounded-2xl border border-white/50 bg-white/80 px-10 py-8 text-center shadow-xl ring-1 ring-black/5 backdrop-blur-lg backdrop-saturate-150 motion-safe:animate-float">
    <span aria-hidden="true" className="absolute left-4 top-2 font-serif text-7xl leading-none text-blue-900/30">
      “
    </span>

    <blockquote className="font-serif text-md italic leading-relaxed text-blue-900/60">
      ARB company focuses on construction, supply, and civil engineering, with
      emphasis on affordability, productivity and quality.
    </blockquote>

    <span aria-hidden="true" className="absolute bottom-0 right-4 translate-y-2 font-serif text-7xl leading-none text-blue-900/30">
      ”
    </span>
  </figure>
</div>
</>
  );
}
