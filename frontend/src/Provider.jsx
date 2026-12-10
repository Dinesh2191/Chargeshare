import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Provider() {

  const navigate = useNavigate();

  const [charger, setCharger] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    chargerType: "",
    chargingSpeed: "",
    price: "",
    availableFrom: "",
    availableTo: ""
  });

  const handleChange = (e) => {
    setCharger({
      ...charger,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "https://chargeshare-production-6f7bf347.up.railway.app/user",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(charger)
        }
      );

      if (response.ok) {

        alert("Charging point added successfully!");

        setCharger({
          name: "",
          address: "",
          city: "",
          pincode: "",
          chargerType: "",
          chargingSpeed: "",
          price: "",
          availableFrom: "",
          availableTo: ""
        });

      } else {

        alert("Failed to add charging point");

      }

    } catch (error) {

      console.error(error);

      alert("Cannot connect to Spring Boot server");

    }
  };

  return (

    <div className="provider-page">

      {/* LEFT SIDE */}

      <div className="provider-left">

        <button
          className="provider-back"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="provider-content">

          <span className="provider-label">
            CHARGING PROVIDER
          </span>

          <h1>
            Power the
            <span> EV Revolution</span>
          </h1>

          <p>
            List your charging point and help electric
            vehicle users find convenient charging
            options near them.
          </p>


          <div className="provider-benefits">

            <div className="benefit">

              <div className="benefit-icon">
                🌱
              </div>

              <div>
                <h3>Support Clean Energy</h3>

                <p>
                  Help build a greener and cleaner future.
                </p>
              </div>

            </div>


            <div className="benefit">

              <div className="benefit-icon">
                ₹
              </div>

              <div>
                <h3>Earn Extra Income</h3>

                <p>
                  Get paid for sharing your charging point.
                </p>
              </div>

            </div>


            <div className="benefit">

              <div className="benefit-icon">
                ⚡
              </div>

              <div>
                <h3>Support EV Users</h3>

                <p>
                  Make charging easier for people near you.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="provider-right">

        <div className="provider-form-card">

          <div className="form-heading">

            <div className="heading-icon">
              ⚡
            </div>

            <div>

              <span>
                LIST YOUR CHARGING POINT
              </span>

              <h2>
                Add Charging Point Details
              </h2>

              <p>
                Fill in the details below to make your
                charging point discoverable on ChargeShare.
              </p>

            </div>

          </div>


          <form onSubmit={handleSubmit}>


            {/* LOCATION */}

            <div className="provider-section">

              <div className="section-title">

                <div className="section-icon">
                  📍
                </div>

                <div>
                  <h3>Location Details</h3>

                  <p>
                    Enter the location where your charger
                    is available.
                  </p>
                </div>

              </div>


              <div className="form-group">

                <label>
                  Charging Point Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={charger.name}
                  onChange={handleChange}
                  placeholder="Example: Dinesh Home Charger"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={charger.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  required
                />

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={charger.city}
                    onChange={handleChange}
                    placeholder="Bangalore"
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={charger.pincode}
                    onChange={handleChange}
                    placeholder="560034"
                    required
                  />

                </div>

              </div>


              <div className="location-info">

                📍 The address will be visible to EV users
                when they search for charging points.

              </div>

            </div>


            {/* CHARGER DETAILS */}

            <div className="provider-section">

              <div className="section-title">

                <div className="section-icon">
                  🔌
                </div>

                <div>

                  <h3>
                    Charger Details
                  </h3>

                  <p>
                    Tell EV users about your charging equipment.
                  </p>

                </div>

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Charger Type
                  </label>

                  <select
                    name="chargerType"
                    value={charger.chargerType}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select charger type
                    </option>

                    <option value="AC">
                      AC Charger
                    </option>

                    <option value="DC">
                      DC Fast Charger
                    </option>

                  </select>

                </div>


                <div className="form-group">

                  <label>
                    Charging Speed
                  </label>

                  <select
                    name="chargingSpeed"
                    value={charger.chargingSpeed}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select charging speed
                    </option>

                    <option value="3.3 kW">
                      3.3 kW
                    </option>

                    <option value="7.4 kW">
                      7.4 kW
                    </option>

                    <option value="11 kW">
                      11 kW
                    </option>

                    <option value="22 kW">
                      22 kW
                    </option>

                    <option value="50 kW">
                      50 kW
                    </option>

                  </select>

                </div>

              </div>


              <div className="form-group">

                <label>
                  Price per kWh
                </label>

                <div className="price-box">

                  <span>₹</span>

                  <input
                    type="number"
                    name="price"
                    value={charger.price}
                    onChange={handleChange}
                    placeholder="15"
                    required
                  />

                  <span className="price-unit">
                    / kWh
                  </span>

                </div>

              </div>

            </div>


            {/* AVAILABILITY */}

            <div className="provider-section">

              <div className="section-title">

                <div className="section-icon">
                  🕐
                </div>

                <div>

                  <h3>
                    Availability
                  </h3>

                  <p>
                    Set the hours when EV users can use your charger.
                  </p>

                </div>

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Available From
                  </label>

                  <input
                    type="time"
                    name="availableFrom"
                    value={charger.availableFrom}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Available Until
                  </label>

                  <input
                    type="time"
                    name="availableTo"
                    value={charger.availableTo}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

            </div>


            <button
              type="submit"
              className="add-charger-button"
            >
              ⚡ Add Charging Point
            </button>
          <br></br><br></br>
            <button
  type="button"
 className="add-charger-button"
 
 onClick={() => navigate("/orders")}
>
  View Orders
</button>



          </form>

        </div>

      </div>

    </div>
  );
}

export default Provider; 
