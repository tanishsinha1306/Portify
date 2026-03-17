import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-3xl font-bold mb-6 tracking-wider">
              DEZERV
            </h2>

            {/* QR Box */}
            <div className="bg-zinc-900 rounded-2xl p-6 flex gap-6 items-center w-fit mb-10">

              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example"
                alt="QR"
                className="w-28 h-28 bg-white p-2 rounded-md"
              />

              <div>
                <p className="font-semibold">
                  Track all your investments <br /> in one place
                </p>

                <p className="text-gray-400 text-sm mt-2">
                  Download Dezerv App
                </p>

                <div className="flex gap-3 mt-3">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/App_Store_%28iOS%29.svg"
                    alt="App Store"
                    className="h-8"
                  />
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Play Store"
                    className="h-8"
                  />
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <p className="text-gray-400 text-lg mb-6">
              Our weekly expert newsletter on stories that <br />
              matter to your money.
            </p>

            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-3 bg-zinc-800 text-white rounded-l-xl focus:outline-none"
              />
              <button className="px-6 py-3 bg-zinc-600 hover:bg-zinc-500 rounded-r-xl font-semibold">
                Subscribe
              </button>
            </div>

          </div>

          {/* RIGHT SIDE LINKS */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">

            {/* Column 1 */}
            <div>
              <h3 className="font-semibold text-gray-400 mb-4">
                Knowledge Repository
              </h3>
              <ul className="space-y-3 text-white">
                <li className="hover:text-gray-400 cursor-pointer">Bonds</li>
                <li className="hover:text-gray-400 cursor-pointer">IPA</li>
                <li className="hover:text-gray-400 cursor-pointer">Mutual Funds</li>
                <li className="hover:text-gray-400 cursor-pointer">
                  Portfolio Management Services
                </li>
                <li className="hover:text-gray-400 cursor-pointer">Wealth Monitor</li>
                <li className="hover:text-gray-400 cursor-pointer">ERS Factsheet</li>
                <li className="hover:text-gray-400 cursor-pointer">DDD+ Factsheet</li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="font-semibold text-gray-400 mb-4">
                About
              </h3>
              <ul className="space-y-3">
                <li className="hover:text-gray-400 cursor-pointer">Team</li>
                <li className="hover:text-gray-400 cursor-pointer">Careers</li>
                <li className="hover:text-gray-400 cursor-pointer">FAQs</li>
                <li className="hover:text-gray-400 cursor-pointer">Blog</li>
                <li className="hover:text-gray-400 cursor-pointer">
                  Investment Philosophy
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="font-semibold text-gray-400 mb-4">
                Legal
              </h3>
              <ul className="space-y-3">
                <li className="hover:text-gray-400 cursor-pointer">Contact</li>
                <li className="hover:text-gray-400 cursor-pointer">Disclaimer</li>
                <li className="hover:text-gray-400 cursor-pointer">Fraud Notice</li>
                <li className="hover:text-gray-400 cursor-pointer">ODR Portal</li>
                <li className="hover:text-gray-400 cursor-pointer">Privacy</li>
                <li className="hover:text-gray-400 cursor-pointer">
                  Returns & Cancellation
                </li>
                <li className="hover:text-gray-400 cursor-pointer">Security</li>
                <li className="hover:text-gray-400 cursor-pointer">
                  Terms & Disclosure
                </li>
                <li className="hover:text-gray-400 cursor-pointer">KYC Check</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 mt-20 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Dezerv. All rights reserved.
        </div>

      </div>

    </footer>
  );
}