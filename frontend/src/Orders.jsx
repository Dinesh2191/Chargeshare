import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Order.css";


function Orders() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {

      const response = await fetch("https://chargeshare-production-6f7bf347.up.railway.app/book");

      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }

      const data = await response.json();

      setBookings(data);

    } catch (error) {

      console.log(error);
      alert("Unable to load bookings.");

    } finally {

      setLoading(false);

    }
  };


  const deleteBooking = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      const response = await fetch(
        `https://chargeshare-production-6f7bf347.up.railway.app/booking/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setBookings(
        bookings.filter((booking) => booking.id !== id)
      );

      alert("Booking deleted successfully.");

    } catch (error) {

      console.log(error);
      alert("Unable to delete booking.");

    }
  };


  return (
    <div className="orders-page">

      {/* Header */}

      <div className="orders-header">

        <div>
          <p className="orders-small-title">
            CHARGESHARE
          </p>

          <h1>
            My Bookings
          </h1>

          <p className="orders-subtitle">
            View and manage your EV charging bookings
          </p>
        </div>

        <div className="orders-header-buttons">

          <Link
            to="/"
            className="back-home-button"
          >
            ←  Go back to home
          </Link>

          <Link
            to="/provider"
            className="provider-button"
          >
            + List Your Charger
          </Link>

        </div>

      </div>


      {/* Main content */}

      <div className="orders-container">

        {loading ? (

          <div className="orders-message">

            <h2>
              Loading bookings...
            </h2>

            <p>
              Please wait while we fetch your bookings.
            </p>

          </div>

        ) : bookings.length === 0 ? (

          <div className="orders-message">

            <div className="empty-icon">
              ⚡
            </div>

            <h2>
              No Bookings Yet
            </h2>

            <p>
              You haven't booked any charging points yet.
            </p>

            <div className="empty-page-buttons">

              <Link
                to="/home"
                className="find-charger-button"
              >
                Find a Charging Point
              </Link>

              <Link
                to="/provider"
                className="find-charger-button provider-empty-button"
              >
                + List Your Charger
              </Link>

            </div>

          </div>

        ) : (

          <>

            <div className="booking-count">

              <div>

                <span className="count-number">
                  {bookings.length}
                </span>

                <span className="count-text">
                  {bookings.length === 1
                    ? " Active Booking"
                    : " Active Bookings"}
                </span>

              </div>

            </div>


            <div className="orders-grid">

              {bookings.map((booking) => (

                <div
                  className="order-card"
                  key={booking.id}
                >

                  {/* Card top */}

                  <div className="order-card-header">

                    <div className="order-icon">
                      ⚡
                    </div>

                    <div>

                      <h2>
                        {booking.chargingPointName}
                      </h2>

                      <p>
                        {booking.address}, {booking.city}
                      </p>

                    </div>

                  </div>


                  {/* Booking status */}

                  <div className="booking-status">

                    <span className="status-dot"></span>

                    Booking Confirmed

                  </div>


                  {/* User details */}

                  <div className="order-section">

                    <h3>
                      Customer Details
                    </h3>

                    <div className="order-details">

                      <div className="detail-item">

                        <span>
                          Name
                        </span>

                        <strong>
                          {booking.name}
                        </strong>

                      </div>


                      <div className="detail-item">

                        <span>
                          Car
                        </span>

                        <strong>
                          {booking.carType}
                        </strong>

                      </div>

                    </div>

                  </div>


                  {/* Charging details */}

                  <div className="order-section">

                    <h3>
                      Charging Details
                    </h3>

                    <div className="order-details">

                      <div className="detail-item">

                        <span>
                          Charger Type
                        </span>

                        <strong>
                          {booking.chargerType}
                        </strong>

                      </div>


                      <div className="detail-item">

                        <span>
                          Charging Speed
                        </span>

                        <strong>
                          {booking.chargingSpeed}
                        </strong>

                      </div>


                      <div className="detail-item">

                        <span>
                          Capacity
                        </span>

                        <strong>
                          {booking.chargingCapacity}
                        </strong>

                      </div>


                      <div className="detail-item">

                        <span>
                          Time Needed
                        </span>

                        <strong>
                          {booking.timeNeeded}
                        </strong>

                      </div>

                    </div>

                  </div>


                  {/* Payment */}

                  <div className="order-payment">

                    <div>

                      <span>
                        Payment Method
                      </span>

                      <strong>
                        {booking.paymentMethod}
                      </strong>

                    </div>


                    <div className="price-box">

                      <span>
                        Price 
                      </span>

                      <strong>
                        {booking.price}/kWh
                      </strong>

                    </div>

                  </div>


                  {/* Delete */}

                  <button
                    className="delete-order-button"
                    onClick={() => deleteBooking(booking.id)}
                  >
                    Delete Booking
                  </button>

                </div>

              ))}

            </div>

          </>

        )}

      </div>

    </div>
  );
}

export default Orders;
