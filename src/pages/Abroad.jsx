import React from "react";

// If you wish to use icons, you can use a library like @heroicons/react
// The examples here use SVG inline icons for checkmarks.

const BENEFITS = [
  "Career prospects enhanced",
  "Network expanded worldwide",
  "Personal growth & confidence",
  "Broadened horizons",
];

const STEPS = [
  {
    title: "Step 1: Choosing the Right Program",
    desc:
      "More than 15% grad students and more than 40% undergrad students get this wrong...",
    advTitle: "The LifePage Advantage:",
    advDesc:
      "We asked Madhav... At the end of this process, Madhav chose Astrophysics...",
    img: "madhav.jpeg",
    alt: "Madhav studying Astrophysics",
  },
  {
    title: "Step 2: Choosing the Right College",
    desc: "Once you are clear with what you want to study...",
    advTitle: "The LifePage Advantage:",
    advDesc:
      "Most published rankings are primarily based on factors like weighted salary...",
    img: "colleges.jpg",
    alt: "Top Colleges for Study Abroad",
  },
  {
    title: "Step 3: Writing Stellar SoPs",
    desc: "SOPs are 80% content and 20% language and presentation...",
    advTitle: "The LifePage Advantage:",
    advDesc:
      "After helping you choose the right program and college, we will work quarter by quarter to build your profile...",
    img: "sop.jpg",
    alt: "Statement of Purpose Writing",
  },
  {
    title: "Step 4: After You Get Accepted",
    desc: "Education is a means to an end...",
    advTitle: "The LifePage Advantage:",
    advDesc:
      "We will recommend a visa consultant to you. However, our focus remains on recalibrating your Career Plan...",
    img: "plan.jpg",
    alt: "Career Planning After Acceptance",
  },
];

const ABROAD_GALLERY = [
  {
    src: "kapil1.jpg",
    alt: "Kapil discussing study abroad plans 1",
  },
  {
    src: "kapil2.jpg",
    alt: "Kapil discussing study abroad plans 2",
  },
  {
    src: "kapil3.jpg",
    alt: "Kapil discussing study abroad plans 3",
  },
];

export default function Abroad() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-14 px-4 md:px-0 bg-gradient-to-r from-blue-100 to-cyan-200 mb-12 rounded-lg shadow-lg max-w-6xl mx-auto mt-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Study Abroad with LifePage
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            The LifePage Study Abroad Program helps you navigate the world of international education — with expert guidance, personal planning, and a clear path forward.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition duration-150">
            Get Started
          </button>
        </div>
      </section>

      {/* Why Study Abroad */}
      <section className="max-w-6xl mx-auto px-4 lg:px-0 py-10">
        <div className="md:flex md:items-center gap-12">
          <div className="md:w-2/5 mb-8 md:mb-0">
            <img
              src="lifepage.jpg"
              alt="Students Exploring Their Future Abroad"
              className="w-full h-56 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-3/5">
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mb-4">
              Why Study Abroad?
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-5">
              Everyone should aim to study abroad at some point of time. In today's globalized world, studying abroad enhances your career prospects, enriches your exposure, makes you self confident, widens your network and most importantly it broadens your horizons...
            </p>
            <ul className="space-y-2">
              {BENEFITS.map((benefit, idx) => (
                <li key={benefit} className="flex items-center text-gray-900">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <div className="max-w-6xl mx-auto px-4 lg:px-0 space-y-10 py-8">
        {STEPS.map((step, idx) => (
          <section
            key={step.title}
            className={`grid gap-8 rounded-lg shadow-md bg-white p-6 md:p-10 ${
              idx % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-2 md:flex-row-reverse"
            }`}
          >
            {/* Text Side */}
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">{step.title}</h2>
              <p className="text-gray-700 mb-2">{step.desc}</p>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">{step.advTitle}</h3>
              <p className="text-gray-600">{step.advDesc}</p>
            </div>
            {/* Image Side */}
            <div className="flex items-center justify-center">
              <img
                src={step.img}
                alt={step.alt}
                className="w-full h-56 md:h-72 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
              />
            </div>
          </section>
        ))}
      </div>

      {/* Pricing */}
      <section className="max-w-xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6 text-center">Pricing</h2>
        <p className="text-gray-700 text-center mb-6">
          By investing in the LifePage Study Abroad program, you choose the right career, prepare stellar applications, and get ongoing support for admissions and beyond.
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded-lg shadow-md text-left">
            <thead>
              <tr>
                <th className="py-3 px-4 border-b font-semibold text-gray-700">Item</th>
                <th className="py-3 px-4 border-b font-semibold text-gray-700">Fee</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 px-4 border-b">Orientation Discussion</td>
                <td className="py-2 px-4 border-b">
                  ₹10,000 / $140{" "}
                  <span className="text-xs text-gray-400">(Deducted from program cost)</span>
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border-b">Program Fee (per college)</td>
                <td className="py-2 px-4 border-b">₹50,000 / $700</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Gallery & Signup */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">How do I start?</h2>
        <p className="text-gray-700 mb-6">
          Sign up for orientation on Zoom or at our office in Dehradun, India. Meet our expert advisors, plan your study abroad, and take the first step.
        </p>
        <div className="flex flex-wrap justify-center gap-6 mb-4">
          {ABROAD_GALLERY.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              className="w-40 h-40 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
            />
          ))}
        </div>
        <p className="text-gray-700 mb-6">
          Pay ₹10,000 (or $140) for your orientation meeting. If you continue, this fee is deducted from the program cost.
        </p>
        <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-8 py-3 rounded-lg shadow transition duration-150">
          Sign Up Now
        </button>
      </section>
    </div>
  );
}
