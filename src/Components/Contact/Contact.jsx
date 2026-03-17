import React from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {

  const navigate = useNavigate();

  return (
    <div className="bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center justify-between gap-16">

        <div className="w-full lg:w-1/2">

          <h1 className="text-4xl lg:text-5xl font-black leading-tight">
            50% of high-net worth <br />
          portfolios fail to beat the<br />
           benchmark
          </h1>

          <p className="text-gray-400 text-lg mt-6 ">
            Based on Dezerv’s App Analysis of ~54,000 portfolios with value of over INR 40 lakh each*
          </p>

         

     <h1 className="text-white text-lg underline mt-6">Find Out Why ?</h1>

        </div>

        <div className="w-full lg:w-1/2 ">
        <img src="https://www.dezerv.in/campaigns/_next/static/media/problem_web.30870dfc.svg" alt="logo" />
        </div>

      </section>

    </div>
  );
}
