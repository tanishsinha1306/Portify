import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function User() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);

  const steps = ["Create", "Track", "Evaluate", "Update"];

  const content = [
    {
      number: "01",
      title:
        "We offer bouquet of investment approaches to suit your financial goals",
        Image:"https://www.dezerv.in/campaigns/_next/static/media/recommended-plan.a07f773f.svg"
    },
    {
      number: "02",
      title:
        "We track markets continuously to optimise and protect your portfolio",
        Image:"https://www.dezerv.in/campaigns/_next/static/media/market-tracking.9aa0ec82.svg"
    },
    {
      number: "03",
      title:
        "We evaluate performance regularly to ensure alignment with your goals",
        Image:"https://www.dezerv.in/campaigns/_next/static/media/evaluate.959cf82c.svg"
    },
    {
      number: "04",
      title:
        "We update strategies dynamically based on market and life changes",
        Image:"https://www.dezerv.in/campaigns/_next/static/media/regular-updates.3e4b5f17.svg"
    },
  ];

  return (
    <div className="bg-[#141414] text-white min-h-screen">

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 pt-24 flex flex-col lg:flex-row justify-between items-center gap-8">

        <h1 className="text-4xl lg:text-5xl font-black leading-tight">
          Our unique approach to wealth <br />
          management
        </h1>

        <button
          onClick={() => navigate("/contact")}
          className="text-black bg-white hover:bg-orange-500 
          focus:ring-4 focus:ring-orange-300 
          font-extrabold rounded-full 
          text-lg px-6 lg:px-8 py-3 transition duration-300"
        >
          Schedule an expert call
        </button>

      </div>

      {/* Steps Navigation */}
      <div className="flex justify-center gap-8 mt-20 mb-16 flex-wrap">
        {steps.map((step, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`px-8 py-3 rounded-full transition ${
              active === index
                ? "bg-white text-black"
                : "bg-zinc-900 text-white border border-zinc-700 hover:bg-zinc-800"
            }`}
          >
            {step}
          </button>
        ))}
      </div>

      {/* Content Card */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#f3f3f3] text-black rounded-3xl p-16 flex flex-col lg:flex-row items-center gap-12">

          <div className="lg:w-1/2">

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center font-semibold">
                {content[active].number}
              </div>
              <span className="uppercase tracking-wide text-sm">
                {steps[active]}
              </span>
            </div>

            <p className="text-3xl lg:text-4xl leading-tight">
              {content[active].title}
            </p>

          </div>

          {/* Right Side Placeholder (you can add image/chart here later) */}
         <div className="lg:w-1/2 flex justify-center">
  <img
    src={content[active].Image}
    alt={steps[active]}
    className="w-full max-w-md rounded-2xl shadow-2xl transition duration-500"
  />
</div>

        </div>
      </div>

    </div>
  );
}
