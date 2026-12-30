import { useState, type FormEvent } from "react";

const types = ["Construction", "General", "Civil", "Supply", "Others"];
const field =
  "w-full rounded-full border border-gray-300 bg-transparent px-4 py-3 text-sm text-black outline-none focus:border-blue-700";

const info = [
  { title: "Location", lines: ["Your office address", "Monday–Friday, 9:00–17:00"] },
  { title: "Social media", lines: ["Instagram", "Facebook", "LinkedIn", "TikTok"] },
  { title: "Email", lines: ["your@email.com"] },
  { title: "Contact", lines: ["+60 00-000 0000"] },
];

export default function ContactUs() {
  const [type, setType] = useState("General");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log({ ...data, type }); // connect your email service here
  }

  return (
    <section id="contact" className="  p-4 sm:p-8">
      <div className="relative grid gap-5 overflow-hidden rounded-3xl bg-[url('/ContactUs.jpeg')] bg-cover bg-center p-4 sm:p-8 lg:grid-cols-[1fr_470px]">
        <div className="absolute inset-0 bg-slate-800/50" />

        <div className="relative flex flex-col justify-between gap-12 text-white">
          <div>
            <h2 className="text-4xl leading-tight sm:text-5xl">
              You have questions,<br />we have answers
            </h2>
            <p className="mt-4 max-w-sm text-sm text-white/80">
              Tell us about your construction, supply or civil engineering needs.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {info.map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 text-lg">{item.title}</h3>
                {item.lines.map((line) => (
                  <p key={line} className="text-sm leading-6 text-white/80">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative rounded-2xl bg-gray-50 p-4 sm:p-5">
          <h3 className="text-xl text-black">Tell us what you need</h3>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input name="firstName" placeholder="First Name" aria-label="First Name" required className={field} />
            <input name="lastName" placeholder="Last Name" aria-label="Last Name" className={field} />
            <input name="country" placeholder="Country" aria-label="Country" className={field} />
            <input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone Number" className={field} />
            <input name="email" type="email" placeholder="Email Address" aria-label="Email Address" required className={`${field} sm:col-span-2`} />
          </div>

          <p className="mt-8 text-sm text-black/60">Type of inquiry</p>
          <div className="mt-3 flex flex-wrap justify-between gap-2">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={type === t}
                onClick={() => setType(t)}
                className={`rounded-full border px-4 py-2 text-xs ${type === t ? "border-blue-700 bg-white text-black" : "border-gray-300 text-black/40"}`}
              >
                {t}
              </button>
            ))}
          </div>

          <textarea name="message" placeholder="Message" aria-label="Message" required rows={3} className={`${field} mt-4 rounded-2xl!`} />

          <label className="mt-3 flex items-center gap-2 text-xs text-black/50">
            <input type="checkbox" name="updates" /> I’d like to receive offers and updates
          </label>

          <button type="submit" className="mt-8 w-full rounded-full border border-gray-300 bg-white py-3 text-sm text-black hover:border-blue-700">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}