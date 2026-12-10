// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./App.css";
// import backImage from "./assets/back.png";

// function Role() {

//   const navigate = useNavigate();

//   return (

  


//     <div className="role-page">

//       <div className="role-container">

//         <h1>Welcome to ChargeShare</h1>

//         <p className="role-subtitle">
//           How would you like to use ChargeShare?
//         </p>

//         <div className="role-cards">

//           {/* EV USER */}
//           <div className="role-card">

//             <div className="role-icon">
//               ⚡
//             </div>

//             <h2>I'm an EV User</h2>

//             <p>
//               Find nearby EV charging points and charge your vehicle.
//             </p>

//             <button onClick={() => navigate("/home")}>
//               Continue as User
//             </button>

//           </div>


//           {/* PROVIDER */}
//           <div className="role-card">

//             <div className="role-icon">
//               🔌
//             </div>

//             <h2>I'm a Charging Provider</h2>

//             <p>
//               List your charging point and allow EV users to charge.
//             </p>

//             <button onClick={() => navigate("/Provider")}>
//               Continue as Provider
//             </button>


            

//           </div>

//         </div>

//       </div>

//     </div>
   
//   );
// }

// export default Role;
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

import backImage from "./assets/back.png";

function Role() {

  const navigate = useNavigate();

  return (

    <div className="rp-page">

      <div className="rp-circle"></div>


      {/* ================= HEADER ================= */}

      <header className="rp-header">

        <div className="rp-brand">

          <div className="rp-logo">

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#06261C"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
            </svg>

          </div>

          <span className="rp-brand-name">
            ChargeShare
          </span>

        </div>

        <nav className="rp-nav">
          <a href="#roles">Home</a>
          <a href="#how">How it works</a>
        </nav>

      </header>


      {/* ================= MAIN ================= */}

      <main className="rp-main" id="roles">

        {/* ---------- LEFT ---------- */}

        <section className="rp-left">

          <div className="rp-pill">
            <span className="rp-pill-dot"></span>
            Find. Book. Charge.
          </div>

          <h1 className="rp-title">
            Welcome to
            <br />
            <span>ChargeShare</span>
          </h1>

          <p className="rp-subtitle">
            How would you like to use ChargeShare?
          </p>


          <div className="rp-roles">

            {/* EV USER */}
            <button
              type="button"
              className="rp-role"
              onClick={() => navigate("/home")}
            >

              <span className="rp-role-icon">

                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#06261C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>

              </span>

              <span className="rp-role-text">

                <span className="rp-role-title">
                  I'm an EV User
                </span>

                <span className="rp-role-desc">
                  Find nearby EV charging points and charge your vehicle.
                </span>

              </span>

              <span className="rp-arrow">

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#06261C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>

              </span>

            </button>


            {/* PROVIDER */}
            <button
              type="button"
              className="rp-role"
              onClick={() => navigate("/provider-login")}
            >

              <span className="rp-role-icon white">

                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#06261C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0V8zM12 17v5" />
                </svg>

              </span>

              <span className="rp-role-text">

                <span className="rp-role-title">
                  I'm a Charging Provider
                </span>

                <span className="rp-role-desc">
                  List your charging point and allow EV users to charge.
                </span>

              </span>

              <span className="rp-arrow">

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#06261C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>

              </span>

            </button>

          </div>

        </section>


        {/* ---------- RIGHT: CAR ---------- */}

        <section className="rp-right">

          <svg
            className="rp-car"
            viewBox="-50 0 650 330"
            role="img"
            aria-label="Electric car plugged into a charging station"
          >

            {/* road */}
            <rect x="-50" y="256" width="650" height="60" fill="#0A3527" />
            <rect x="-30" y="284" width="60" height="5" rx="2.5" fill="#1B5A45" />
            <rect x="90" y="284" width="60" height="5" rx="2.5" fill="#1B5A45" />
            <rect x="210" y="284" width="60" height="5" rx="2.5" fill="#1B5A45" />
            <rect x="330" y="284" width="60" height="5" rx="2.5" fill="#1B5A45" />
            <rect x="450" y="284" width="60" height="5" rx="2.5" fill="#1B5A45" />
            <ellipse cx="290" cy="262" rx="270" ry="10" fill="#041C14" />

            {/* charging station */}
            <rect x="-34" y="112" width="42" height="144" rx="12" fill="#E3F3E8" />
            <rect x="-26" y="124" width="26" height="30" rx="6" fill="#06261C" />
            <path d="M-10 128 -18 140h6l-2 10 10-14h-6l2-8z" fill="#4ADE80" />
            <rect x="-26" y="164" width="26" height="6" rx="3" fill="#86EFAC" />

            {/* cable */}
            <path
              d="M8 178 Q34 232 64 186"
              fill="none"
              stroke="#86EFAC"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* car body */}
            <path
              d="M60 214 L60 186 Q60 170 78 166 L150 150 Q185 104 240 100 L360 100 Q412 102 442 150 L490 160 Q512 165 512 188 L512 214 Z"
              fill="#4ADE80"
            />
            <path d="M178 150 Q200 118 245 116 L300 116 L300 150 Z" fill="#06261C" />
            <path d="M312 116 L360 116 Q392 120 412 150 L312 150 Z" fill="#06261C" />
            <rect x="296" y="116" width="6" height="34" fill="#4ADE80" />
            <rect x="150" y="168" width="40" height="5" rx="2.5" fill="#15803D" />
            <rect x="300" y="168" width="40" height="5" rx="2.5" fill="#15803D" />

            {/* charge port + headlight */}
            <circle cx="66" cy="180" r="7" fill="#06261C" />
            <circle cx="66" cy="180" r="3" fill="#86EFAC" />
            <rect x="498" y="168" width="14" height="10" rx="4" fill="#FFF7C2" />
            <path
              d="M512 170 L600 146 L600 204 L512 178 Z"
              fill="#FFF7C2"
              opacity="0.14"
            />

            {/* wheels */}
            <circle cx="150" cy="214" r="46" fill="#041C14" />
            <circle cx="420" cy="214" r="46" fill="#041C14" />
            <circle cx="150" cy="214" r="36" fill="#0F2D24" />
            <circle cx="420" cy="214" r="36" fill="#0F2D24" />
            <circle cx="150" cy="214" r="20" fill="#B7D4C5" />
            <circle cx="420" cy="214" r="20" fill="#B7D4C5" />
            <circle cx="150" cy="214" r="7" fill="#06261C" />
            <circle cx="420" cy="214" r="7" fill="#06261C" />

            {/* lightning bolt above car */}
            <path d="M255 40 242 62h10l-3 18 16-24h-10l3-16z" fill="#4ADE80" />

          </svg>

        </section>

      </main>


      {/* ================= STEPS ================= */}

      <section className="rp-steps" id="how">

        <div className="rp-step">
          <span className="rp-step-number">1</span>
          Find a charger nearby
        </div>

        <div className="rp-step">
          <span className="rp-step-number">2</span>
          Book your slot
        </div>

        <div className="rp-step">
          <span className="rp-step-number">3</span>
          Charge and go
        </div>

      </section>

    </div>

  );
}

export default Role;
