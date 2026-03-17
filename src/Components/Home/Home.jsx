import React from "react";
import { useNavigate } from "react-router-dom";
import BookCall from "../BookCall/BookCall";

export default function Home() {
  const navigate = useNavigate();

  const stats = [
    {
      number: "₹15,000",
      suffix: "cr+",
      label: "Client assets in 4 years",
    },
    {
      number: "5,000+",
      suffix: "",
      label: "Clients Trust Dezerv",
    },
    {
      number: "20+",
      suffix: "",
      label: "Years of Experience",
    },
  ];

  return (
    <div className="bg-black text-white">

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2">

          <h1 className="text-4xl lg:text-7xl font-black leading-tight">
            Dezerv: Your Family’s
          </h1>

          <h1 className="text-4xl lg:text-7xl font-black leading-tight mt-4">
            Wealth Partner
          </h1>

          <ul className="mt-10 space-y-4">
            <li className="text-xl font-semibold text-gray-300">
              ✅ Helps in achieving your financial goals
            </li>
            <li className="text-xl font-semibold text-gray-300">
              ✅ End-to-End Wealth Management
            </li>
            <li className="text-xl font-semibold text-gray-300">
              ✅ Personalised Investment Strategies
            </li>
          </ul>

          <div className="mt-10 flex items-center gap-6 flex-wrap">
            <button
              onClick={() => navigate("/book-call")}
              className="bg-white text-black font-bold rounded-full 
              text-lg px-8 py-3 hover:bg-orange-500 transition duration-300"
            >
              Book a free call
            </button>

            <span
              onClick={() => navigate("/how-it-works")}
              className="text-gray-300 hover:text-orange-500 
              font-semibold underline underline-offset-4 cursor-pointer"
            >
              See how it works
            </span>
          </div>
        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="w-full lg:w-1/2 flex justify-center gap-6">
          <img
            src="https://images.moneycontrol.com/static-mcnews/2025/12/20251231061612_Sandeep_Jethwani.jpg"
            alt="Founder 1"
            className="w-40 lg:w-48 h-60 lg:h-72 object-cover rounded-2xl 
            hover:scale-105 transition duration-500"
          />

          <img
            src="https://pbs.twimg.com/profile_images/1621434361764790272/8rvwBEqE_400x400.jpg"
            alt="Founder 2"
            className="w-40 lg:w-48 h-60 lg:h-72 object-cover rounded-2xl 
            hover:scale-105 transition duration-500"
          />

          <img
            src="https://pbs.twimg.com/profile_images/1613169777354342401/2FD4Vpoc_400x400.jpg"
            alt="Founder 3"
            className="w-40 lg:w-48 h-60 lg:h-72 object-cover rounded-2xl 
            hover:scale-105 transition duration-500"
          />
        </div>
      </section>

      {/* ================= WHY CHOOSE SECTION ================= */}
      <section className="bg-[#141414] py-32">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="text-4xl lg:text-6xl font-black">
              Why choose Dezerv?
            </h2>

            <button 
            onClick={() => navigate("/book-call")}
            className="bg-white text-black font-bold 
            rounded-full px-8 py-3 hover:bg-orange-500 transition duration-300">
              Schedule an Expert Call
            </button>
          </div>

          {/* Stats Cards */}
          <div className="mt-20 flex flex-wrap justify-center gap-12">

            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-black hover:bg-zinc-800 transition 
                rounded-2xl p-12 w-72 text-center"
              >
                <h3 className="text-3xl font-bold">
                  {item.number}
                  <span className="text-xl"> {item.suffix}</span>
                </h3>

                <p className="mt-4 text-gray-400 font-semibold">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}
