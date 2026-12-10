import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./App.css";

function Booking() {

  const navigate = useNavigate();
  const location = useLocation();

  const chargingPoint = location.state?.chargingPoint;


  // ============================================
  // BOOKING FORM DATA
  // ============================================

  const [booking, setBooking] = useState({
    name: "",
    carType: "",
    chargingCapacity: "",
    timeNeeded: "",
    paymentMethod: ""
  });


  // ============================================
  // BOOKED STATUS
  // ============================================

  const [booked, setBooked] = useState(false);

  const [bookingId, setBookingId] = useState(null);


  // ============================================
  // HANDLE INPUT
  // ============================================

  const handleChange = (e) => {

    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });

  };


  // ============================================
  // CONFIRM BOOKING
  // ============================================

  const confirmBooking = async (e) => {

    e.preventDefault();


    if (!chargingPoint) {

      alert("Charging point information not found.");

      return;

    }


    const bookingData = {

      name: booking.name,

      carType: booking.carType,

      chargingCapacity: booking.chargingCapacity,

      timeNeeded: booking.timeNeeded,

      paymentMethod: booking.paymentMethod,

      chargingPointName: chargingPoint.name,

      address: chargingPoint.address,

      city: chargingPoint.city,

      chargerType: chargingPoint.chargerType,

      chargingSpeed: chargingPoint.chargingSpeed,

      price: chargingPoint.price

    };


    try {

      const response = await fetch(
        "https://chargeshare-production-6f7bf347.up.railway.app/book",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(bookingData)
        }
      );


      if (!response.ok) {

        throw new Error(
          "Booking failed"
        );

      }


      // Get saved booking from Spring Boot

      const savedBooking =
        await response.json();


      console.log(
        "Saved booking:",
        savedBooking
      );


      // Save booking ID

      setBookingId(
        savedBooking.id
      );


      // Change button to Booked

      setBooked(true);


      alert(
        "Booking Confirmed Successfully!"
      );


    } catch (error) {

      console.log(
        "Booking error:",
        error
      );


      alert(
        "Unable to save booking. Please check Spring Boot server."
      );

    }

  };


  // ============================================
  // DELETE BOOKING
  // ============================================

  const deleteBooking = async () => {

    if (!bookingId) {

      alert(
        "Booking ID not found."
      );

      return;

    }


    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this booking?"
      );


    if (!confirmDelete) {
      return;
    }


    try {

      const response = await fetch(
        `https://chargeshare-production-6f7bf347.up.railway.app/booking/${bookingId}`,
        {
          method: "DELETE"
        }
      );


      if (!response.ok) {

        throw new Error(
          "Delete failed"
        );

      }


      alert(
        "Booking deleted successfully."
      );


      // Reset booking status

      setBooked(false);

      setBookingId(null);


      // Clear form

      setBooking({
        name: "",
        carType: "",
        chargingCapacity: "",
        timeNeeded: "",
        paymentMethod: ""
      });


    } catch (error) {

      console.log(
        "Delete error:",
        error
      );


      alert(
        "Unable to delete booking."
      );

    }

  };


  // ============================================
  // NAVIGATE ME
  // ============================================

  const navigateMe = () => {

    if (!chargingPoint) {

      alert(
        "Charging point information not found."
      );

      return;

    }


    const latitude =
      parseFloat(
        chargingPoint.latitude
      );


    const longitude =
      parseFloat(
        chargingPoint.longitude
      );


    if (
      isNaN(latitude) ||
      isNaN(longitude)
    ) {

      alert(
        "Charging point location is not available."
      );

      return;

    }


    navigate(
      "/home",
      {
        state: {

          navigateTo: {

            latitude: latitude,

            longitude: longitude

          }

        }

      }
    );

  };


  // ============================================
  // PAGE
  // ============================================

  return (

    <div className="booking-page">

      <div className="booking-card">


        <h1>
          Book Charging Point
        </h1>


        <p>
          Enter your details to book this charging point.
        </p>


        {/* ======================================
            CHARGING POINT
        ====================================== */}

        {chargingPoint && (

          <div className="selected-charging-point">

            <h3>
              {chargingPoint.name}
            </h3>


            <p>
              {chargingPoint.address},{" "}
              {chargingPoint.city}
            </p>


            <p>
              Charger:{" "}
              {chargingPoint.chargerType}
            </p>


            <p>
              Charging Speed:{" "}
              {chargingPoint.chargingSpeed}
            </p>


            <p>
              Price: ₹ 100
              {chargingPoint.price}/kWh
            </p>

          </div>

        )}


        {/* ======================================
            FORM
        ====================================== */}

        <form
          onSubmit={confirmBooking}
        >


          <label>
            Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={booking.name}
            onChange={handleChange}
            required
            disabled={booked}
          />


          <label>
            Car Type
          </label>

          <input
            type="text"
            name="carType"
            placeholder="Example: Tata Nexon EV"
            value={booking.carType}
            onChange={handleChange}
            required
            disabled={booked}
          />


          <label>
            Charging Capacity
          </label>

          <input
            type="text"
            name="chargingCapacity"
            placeholder="Example: 40 kWh"
            value={booking.chargingCapacity}
            onChange={handleChange}
            required
            disabled={booked}
          />


          <label>
            Time Needed
          </label>

          <select
            name="timeNeeded"
            value={booking.timeNeeded}
            onChange={handleChange}
            required
            disabled={booked}
          >

            <option value="">
              Select charging time
            </option>

            <option value="30 minutes">
              30 minutes
            </option>

            <option value="1 hour">
              1 hour
            </option>

            <option value="2 hours">
              2 hours
            </option>

            <option value="3 hours">
              3 hours
            </option>

          </select>


          <label>
            Payment Method
          </label>

          <select
            name="paymentMethod"
            value={booking.paymentMethod}
            onChange={handleChange}
            required
            disabled={booked}
          >

            <option value="">
              Select payment method
            </option>

            <option value="UPI">
              UPI
            </option>

            <option value="Card">
              Credit / Debit Card
            </option>

            <option value="Cash">
              Cash
            </option>

          </select>


          {/* ======================================
              CONFIRM / BOOKED BUTTON
          ====================================== */}

          <button
            type="submit"
            className="confirm-booking-button"
            disabled={booked}
          >

            {booked
              ? "Booked"
              : "Confirm Booking"}

          </button>


          {/* ======================================
              DELETE BOOKING
          ====================================== */}

          {booked && (

            <button
             type="button"
            className="navigate-button"
              onClick={deleteBooking}
            >
              Delete Booking
            </button>

          )}


          {/* ======================================
              NAVIGATE
          ====================================== */}

          <button
            type="button"
            className="navigate-button"
            onClick={navigateMe}
          >
            Navigate Me
          </button>


        </form>

      </div>

    </div>

  );

}

export default Booking;
