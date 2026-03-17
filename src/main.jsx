import React from "react";
import ReactDOM from "react-dom/client";
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from "react-router-dom";

import "./index.css";
import App from "./App";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import User from "./Components/User/User";
import BookCall from "./Components/BookCall/BookCall";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,        // ✅ default route
        element: <Home />,
      },
      {
        path: "about",      // ✅ /about
        element: <About />,
      },
      {
        path:"Problem",
        element:<Contact/>
      },
        {
        path:"Solutions",
        element:<User/>
      },
      {
  path: "book-call",
  element: <BookCall />
}

    ],
  },
]);




ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
