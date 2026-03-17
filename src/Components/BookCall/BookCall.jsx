import React from "react";

import { useState } from "react";

export default function BookCall() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Call request submitted!");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">

      <div className="bg-[#141414] w-full max-w-2xl p-10 rounded-3xl shadow-lg">

        <h2 className="text-4xl font-black mb-10 text-center">
          Schedule a Free Call
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-3 focus:outline-none focus:border-orange-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-3 focus:outline-none focus:border-orange-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-3 focus:outline-none focus:border-orange-500"
          />

          <textarea
            name="message"
            placeholder="Tell us about your goals"
            rows="4"
            onChange={handleChange}
            className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-3 focus:outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            className="w-full bg-white text-black font-bold py-3 rounded-full hover:bg-orange-500 transition duration-300"
          >
            Submit
          </button>

        </form>

      </div>

    </div>
  );
}

