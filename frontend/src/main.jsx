import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Role from "./Role";
import App from "./App";
import Provider from "./Provider";
import Booking from "./Booking";
import Orders from "./Orders";
import ProviderAuth from "./Login";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        {/* First page */}
        <Route path="/" element={<Role />} />

        {/* User main page */}
        <Route path="/home" element={<App />} />
        
  <Route path="/provider" element={<Provider />} />
  <Route path="/orders" element={<Orders />} />
   <Route path="/booking" element={<Booking />} />
<Route path="/provider-login" element={<ProviderAuth />} />

      </Routes>

    </BrowserRouter>

  </React.StrictMode>
);
