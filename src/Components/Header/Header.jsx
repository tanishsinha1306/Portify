import React from "react";
import { Link, NavLink } from "react-router-dom";
import BookCall from "../BookCall/BookCall";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
  return (
    <header className="shadow sticky z-50 top-0 bg-black">
      <nav className="border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://img-cdn.publive.online/fit-in/1200x675/filters:format(webp)
              /entrackr/media/post_attachments/wp-content/uploads/2024/07/Dezerv.png"
              className="mr-3 h-12"
              alt="Logo"
            />
          </Link>

          {/* Right buttons */}
          <div className="flex items-center lg:order-2">
            
 <button
 onClick={() => navigate("/book-call")}
 className="text-black bg-white hover:bg-orange-800 
focus:ring-4 focus:ring-orange-300 
font-extrabold rounded-full 
text-xl px-6 lg:px-8 py-3 lg:py-3.5">
  Book An Expert Call 
  </button>
          </div>

          {/* Nav links */}
          <div className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1">
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                          ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  About Us
                </NavLink>

              </li>

              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                          ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Get Started
                </NavLink>
              </li>

              
              <li>
                <NavLink
                  to="/Problem"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                          ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Problem
                </NavLink>
              </li>

              
              <li>
                <NavLink
                  to="/Solutions"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                         ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Solutions
                </NavLink>
              </li>

{/*               
              <li>
                <NavLink
                  to="/Return"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                        ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Return
                </NavLink>
              </li>

              
              <li>
                <NavLink
                  to="/Testimonials"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                         ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Testimonials
                </NavLink>
              </li>

                <li>
                <NavLink
                  to="/Fees"
                  className={({ isActive }) =>
                    `block text-extrabold text-xl py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 ${
                      isActive
                         ? "text-orange-700"
                        : " text-white hover:text-orange-700"
                    }`
                  }
                >
                  Fees
                </NavLink>
              </li> */}


            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
