import React from "react";

export default function Plan() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white py-10 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
            LifePage Career Plan
          </h1>
        </div>

        {/* Main Content */}
        <div className="mt-6 space-y-5">
          <h2 className="text-xl md:text-2xl font-semibold text-indigo-600">
            14‑hour personalized guidance program
          </h2>
          <p className="text-sm text-gray-700 font-medium">
            Career Counselling | Career Counselor
          </p>
          <p className="text-gray-600">
            Your LifePage Career Advisor facilitates guided introspection to help you identify your best-fit career options and chart a path toward success.
          </p>

          <img
            src="plan_summary.webp"
            alt="Career Plan Summary Visual"
            className="w-full rounded-lg shadow-md object-cover"
          />
          <img
            src="plan_process.webp"
            alt="Career Plan Process"
            className="w-full rounded-lg shadow-md mt-2 object-cover"
          />

          <div className="space-y-3 mt-2">
            <p className="text-gray-700">
              <strong>What’s Next?</strong> Your advisor will guide you step by step on gaining entry into your chosen career.
            </p>
            <p className="text-gray-700">
              <strong>Go Beyond the Obvious.</strong> The LifePage Plan doesn’t stop at “study Architecture”—it recommends certifications, trainings, and more.
            </p>
            <p className="text-gray-700">
              You will systematically explore career paths and make informed, confident choices—with a full personalized action plan.
            </p>
            <p className="text-gray-700">
              Your advisor also helps you hone skills essential for excelling in your selected field, and build the right portfolio and credentials along the way.
            </p>
            <p className="text-gray-700">
              Whether you choose a popular field or a unique niche, the LifePage plan ensures you have clarity, action steps, and ongoing guidance.
            </p>
          </div>
        </div>

        {/* CTA or navigation can be placed below */}
        {/* Example: */}
        {/* 
        <div className="mt-8 flex justify-end pt-4 border-t">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-lg shadow transition duration-150">
            Get Started
          </button>
        </div>
        */}
      </div>
    </div>
  );
}
