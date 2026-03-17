
import React from "react";
import { useNavigate } from "react-router-dom";

export default function About() {

  const navigate = useNavigate();

  return (
    <div className="bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center justify-between gap-16">

        <div className="w-full lg:w-1/2">

          <h1 className="text-4xl lg:text-5xl font-black leading-tight">
            Schedule a call to align <br />
            your investments with <br />
            financial goals
          </h1>


          <p className="text-gray-400 text-lg mt-6 underline">
            What you get on call
          </p>

          <ul className="mt-10 space-y-4">
            <li className="text-xl font-semibold text-gray-300">
              ✅ Talk to an expert about your goals
            </li>
            <li className="text-xl font-semibold text-gray-300">
              ✅ Free in depth analysis of the portfolio
            </li>
            <li className="text-xl font-semibold text-gray-300">
              ✅ Get a tailored portfolio for your goals
            </li>
          </ul>

          <div className="mt-10 flex items-center gap-6 flex-wrap">
            <button
              onClick={() => navigate("/book-call")}
              className="bg-white text-black font-bold rounded-full 
              text-lg px-8 py-3 hover:bg-orange-500 transition duration-300"
            >
              Schedule an Expert Call
            </button>

            <span
              onClick={() => navigate("/how-it-works")}
              className="text-gray-300 hover:text-orange-500 
              font-semibold underline underline-offset-4 cursor-pointer"
            >
              Disclosure
            </span>
          </div>

        </div>

        {/* Video Right Side */}
        <div className="w-full lg:w-1/2">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto rounded-2xl"
          >
            <source
              src="https://d21ldyuk035o7q.cloudfront.net/websiteVideos/calendly_booking_video.mp4"
              type="video/mp4"
            />
          </video>
        </div>

      </section>

    </div>
  );
}

