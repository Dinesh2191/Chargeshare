import React, { useState, useEffect } from "react";
import ProviderAuth from "./Login";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from "react-leaflet";

import {
  useNavigate,
  useLocation
} from "react-router-dom";

import "leaflet/dist/leaflet.css";
import "./App.css";


// =====================================================
// MOVE MAP TO SELECTED CHARGING POINT
// =====================================================

function MapMover({ location }) {

  const map = useMap();

  useEffect(() => {

    if (location) {

      map.setView(
        [location.latitude, location.longitude],
        16
      );

    }

  }, [location, map]);

  return null;
}


// =====================================================
// FIT MAP TO COMPLETE ROUTE
// =====================================================

function RouteFitter({ route }) {

  const map = useMap();

  useEffect(() => {

    if (route && route.length > 0) {

      map.fitBounds(route, {
        padding: [50, 50]
      });

    }

  }, [route, map]);

  return null;
}


// =====================================================
// BOOKING PAGE
// =====================================================

function BookingPage() {

  const navigate = useNavigate();

  const location = useLocation();

  const chargingPoint =
    location.state?.chargingPoint;


  const [booking, setBooking] = useState({

    name: "",
    carType: "",
    chargingCapacity: "",
    timeNeeded: "",
    paymentMethod: ""

  });


  // =====================================================
  // HANDLE INPUT CHANGES
  // =====================================================

  const handleChange = (e) => {

    setBooking({

      ...booking,

      [e.target.name]: e.target.value

    });

  };


  // =====================================================
  // CONFIRM BOOKING
  // =====================================================

  const confirmBooking = (e) => {

    e.preventDefault();


    if (
      !booking.name ||
      !booking.carType ||
      !booking.chargingCapacity ||
      !booking.timeNeeded ||
      !booking.paymentMethod
    ) {

      alert("Please fill all the details");

      return;

    }


    alert("Booking confirmed successfully!");


    navigate("/home");

  };


  // =====================================================
  // NAVIGATE ME
  // =====================================================

  const navigateMe = () => {

    if (!chargingPoint) {

      alert(
        "Charging point information not found."
      );

      return;

    }


    const latitude =
      parseFloat(chargingPoint.latitude);

    const longitude =
      parseFloat(chargingPoint.longitude);


    if (
      isNaN(latitude) ||
      isNaN(longitude)
    ) {

      alert(
        "Charging point location is not available."
      );

      return;

    }


    // Send charging point location
    // to Home Page

    navigate("/home", {

      state: {

        navigateTo: {

          latitude: latitude,

          longitude: longitude

        }

      }

    });

  };


  return (

    <div className="booking-page">


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="navbar">

        <h2>
          ChargeShare
        </h2>

<div className="nav-links">
  <Link to="/" className="nav-link">
    Home
  </Link>
</div>

      </nav>


      {/* =====================================================
          BOOKING FORM
      ===================================================== */}

      <section className="booking-section">

        <h1>
          Book Charging Point
        </h1>


        <p>
          Enter your details to book this charging point.
        </p>


        {/* =====================================================
            SELECTED CHARGING POINT
        ===================================================== */}

        {chargingPoint && (

          <div className="selected-charging-point">

            <h2>
              {chargingPoint.name}
            </h2>


            <p>

              <strong>
                Address:
              </strong>

              {" "}

              {chargingPoint.address}

            </p>


            <p>

              <strong>
                City:
              </strong>

              {" "}

              {chargingPoint.city}

            </p>


            <p>

              <strong>
                Charger:
              </strong>

              {" "}

              {chargingPoint.chargerType}

            </p>


            <p>

              <strong>
                Charging Speed:
              </strong>

              {" "}

              {chargingPoint.chargingSpeed}

            </p>


            <p>

              <strong>
                Price:
              </strong>

              {" "}

              ₹{chargingPoint.price}/kWh

            </p>

          </div>

        )}


        <form
          className="booking-form"
          onSubmit={confirmBooking}
        >


          {/* =====================================================
              NAME
          ===================================================== */}

          <label>
            Your Name
          </label>


          <input

            type="text"

            name="name"

            placeholder="Enter your name"

            value={booking.name}

            onChange={handleChange}

            required

          />


          {/* =====================================================
              CAR TYPE
          ===================================================== */}

          <label>
            Car Type
          </label>


          <select

            name="carType"

            value={booking.carType}

            onChange={handleChange}

            required

          >

            <option value="">
              Select Car Type
            </option>

            <option value="Tata Nexon EV">
              Tata Nexon EV
            </option>

            <option value="MG ZS EV">
              MG ZS EV
            </option>

            <option value="Hyundai Ioniq 5">
              Hyundai Ioniq 5
            </option>

            <option value="Mahindra XUV400">
              Mahindra XUV400
            </option>

            <option value="Other">
              Other
            </option>

          </select>


          {/* =====================================================
              CHARGING CAPACITY
          ===================================================== */}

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

          />


          {/* =====================================================
              TIME NEEDED
          ===================================================== */}

          <label>
            Time Needed
          </label>


          <select

            name="timeNeeded"

            value={booking.timeNeeded}

            onChange={handleChange}

            required

          >

            <option value="">
              Select Time
            </option>

            <option value="30 minutes">
              30 Minutes
            </option>

            <option value="1 hour">
              1 Hour
            </option>

            <option value="2 hours">
              2 Hours
            </option>

            <option value="3 hours">
              3 Hours
            </option>

            <option value="4 hours">
              4 Hours
            </option>

          </select>


          {/* =====================================================
              PAYMENT
          ===================================================== */}

          <label>
            Payment Method
          </label>


          <select

            name="paymentMethod"

            value={booking.paymentMethod}

            onChange={handleChange}

            required

          >

            <option value="">
              Select Payment Method
            </option>

            <option value="UPI">
              UPI
            </option>

            <option value="Credit Card">
              Credit Card
            </option>

            <option value="Debit Card">
              Debit Card
            </option>

            <option value="Cash">
              Cash
            </option>

          </select>


          {/* =====================================================
              CONFIRM BOOKING
          ===================================================== */}

          <button

            type="submit"

            className="confirm-booking-button"

          >
            Confirm Booking

          </button>


          {/* =====================================================
              NAVIGATE ME
          ===================================================== */}

          <button

            type="button"

            className="navigate-button"

            onClick={navigateMe}

          >
            Navigate Me

          </button>


        </form>

      </section>

    </div>

  );

}


// =====================================================
// HOME PAGE
// =====================================================

function HomePage() {

  const navigate = useNavigate();

  const location = useLocation();


  // =====================================================
  // STATES
  // =====================================================

  const [chargingPoints, setChargingPoints] =
    useState([]);


  const [nearbyPoints, setNearbyPoints] =
    useState([]);


  const [searchLocation, setSearchLocation] =
    useState("");


  const [showChargingPoints, setShowChargingPoints] =
    useState(false);


  const [selectedPoint, setSelectedPoint] =
    useState(null);


  // User's current GPS location

  const [userLocation, setUserLocation] =
    useState(null);


  // Actual road route

  const [route, setRoute] =
    useState([]);


  // =====================================================
  // GET ROUTE
  // =====================================================

  const getRoute = async (destination) => {

    if (!navigator.geolocation) {

      alert(
        "Your browser does not support location."
      );

      return;

    }


    // Get user's current location

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const userLatitude =
          position.coords.latitude;

        const userLongitude =
          position.coords.longitude;


        console.log(
          "Your location:",
          userLatitude,
          userLongitude
        );


        // Save user's location

        setUserLocation({

          latitude: userLatitude,

          longitude: userLongitude

        });


        try {

          // OSRM routing API

          const response = await fetch(

            `https://router.project-osrm.org/route/v1/driving/${userLongitude},${userLatitude};${destination.longitude},${destination.latitude}?overview=full&geometries=geojson`

          );


          if (!response.ok) {

            throw new Error(
              "Routing request failed"
            );

          }


          const data =
            await response.json();


          console.log(
            "Route response:",
            data
          );


          if (
            !data.routes ||
            data.routes.length === 0
          ) {

            alert(
              "Route not found."
            );

            return;

          }


          // Get route coordinates

          const coordinates =
            data.routes[0].geometry.coordinates;


          // OSRM gives:
          // [longitude, latitude]

          // Leaflet needs:
          // [latitude, longitude]

          const routeCoordinates =
            coordinates.map(
              ([longitude, latitude]) => [

                latitude,

                longitude

              ]
            );


          // Save route

          setRoute(
            routeCoordinates
          );


          // Set charging point marker

          setSelectedPoint({

            latitude:
              destination.latitude,

            longitude:
              destination.longitude

          });


          console.log(
            "Route created successfully"
          );

        } catch (error) {

          console.log(error);

          alert(
            "Unable to find route."
          );

        }

      },


      // =====================================================
      // LOCATION ERROR
      // =====================================================

      (error) => {

        console.log(
          "Location error:",
          error
        );


        if (
          error.code === 1
        ) {

          alert(
            "Location permission was denied. Please allow location access in your browser."
          );

        } else {

          alert(
            "Unable to get your current location."
          );

        }

      },

      {
        enableHighAccuracy: true,

        timeout: 10000,

        maximumAge: 0

      }

    );

  };


  // =====================================================
  // CHECK FOR NAVIGATION REQUEST
  // =====================================================

  useEffect(() => {

    const destination =
      location.state?.navigateTo;


    if (destination) {

      console.log(
        "Navigation destination received:",
        destination
      );


      getRoute({

        latitude:
          parseFloat(
            destination.latitude
          ),

        longitude:
          parseFloat(
            destination.longitude
          )

      });


      // Remove navigation state
      // from browser history

      window.history.replaceState(
        {},
        "",
        "/home"
      );

    }

  }, [location.state]);


  // =====================================================
  // GET ALL CHARGING POINTS
  // =====================================================

  const getAllChargingPoints = async () => {

    try {

      const response = await fetch(
        "https://chargeshare-production-6f7bf347.up.railway.app/user"
      );


      if (!response.ok) {

        throw new Error(
          "Failed to get charging points"
        );

      }


      const data =
        await response.json();


      setChargingPoints(data);


      return data;

    } catch (error) {

      console.log(error);

      alert(
        "Cannot connect to Spring Boot server"
      );

      return [];

    }

  };


  // =====================================================
  // VIEW ALL CHARGING POINTS
  // =====================================================

  const viewAllChargingPoints = async () => {

    const data =
      await getAllChargingPoints();


    setChargingPoints(data);


    setShowChargingPoints(true);


    setNearbyPoints([]);

  };


  // =====================================================
  // SEARCH LOCATION
  // =====================================================

  const searchChargingPoints = async () => {

    if (!searchLocation.trim()) {

      alert(
        "Please enter a location"
      );

      return;

    }


    const data =
      await getAllChargingPoints();


    const searchText =
      searchLocation
        .toLowerCase()
        .trim();


    const filteredPoints =
      data.filter((point) => {

        const address =
          point.address?.toLowerCase() || "";


        const city =
          point.city?.toLowerCase() || "";


        const pincode =
          String(
            point.pincode || ""
          ).toLowerCase();


        return (

          address.includes(searchText) ||

          city.includes(searchText) ||

          pincode.includes(searchText)

        );

      });


    setNearbyPoints(
      filteredPoints
    );


    setShowChargingPoints(
      false
    );

  };


  // =====================================================
  // KORAMANGALA
  // =====================================================

  const searchKoramangala = async () => {

    setSearchLocation(
      "Koramangala"
    );


    const data =
      await getAllChargingPoints();


    const filtered =
      data.filter((point) => {

        return (

          point.address
            ?.toLowerCase()
            .includes(
              "koramangala"
            ) ||

          point.city
            ?.toLowerCase()
            .includes(
              "koramangala"
            )

        );

      });


    setNearbyPoints(
      filtered
    );


    setShowChargingPoints(
      false
    );

  };


  // =====================================================
  // HSR
  // =====================================================

  const searchHSR = async () => {

    setSearchLocation(
      "HSR Layout"
    );


    const data =
      await getAllChargingPoints();


    const filtered =
      data.filter((point) => {

        return (

          point.address
            ?.toLowerCase()
            .includes("hsr") ||

          point.city
            ?.toLowerCase()
            .includes("hsr")

        );

      });


    setNearbyPoints(
      filtered
    );


    setShowChargingPoints(
      false
    );

  };


  // =====================================================
  // SHOW ON MAP
  // =====================================================

  const showOnMap = (point) => {

    const latitude =
      parseFloat(
        point.latitude
      );


    const longitude =
      parseFloat(
        point.longitude
      );


    setSelectedPoint({

      ...point,

      latitude:
        latitude,

      longitude:
        longitude

    });


    // Clear previous route

    setRoute([]);


    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  };


  // =====================================================
  // BOOK NOW
  // =====================================================

  const bookChargingPoint = (point) => {

    navigate(
      "/booking",
      {

        state: {

          chargingPoint:
            point

        }

      }
    );

  };


  // =====================================================
  // HOME PAGE UI
  // =====================================================

  return (

    <div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}

    <nav className="navbar">

  <h2>
    ChargeShare
  </h2>

  <div className="nav-links">

    <Link to="/" className="nav-link">
      Home
    </Link>

    <a href="#search" className="nav-link">
      Find Charger
    </a>

    <Link to="/provider" className="nav-link">
      List Your Charger
    </Link>

    <Link to="/orders" className="nav-link">
      My Orders
    </Link>

  </div>

</nav>


      {/* =====================================================
          MAP
      ===================================================== */}

      <section className="map-section">

        <MapContainer

          center={[
            12.9716,
            77.5946
          ]}

          zoom={13}

          style={{
            height: "500px",
            width: "100%"
          }}

        >

          <TileLayer

            attribution="&copy; OpenStreetMap contributors"

            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

          />


          {/* Fit entire route on map */}

          <RouteFitter
            route={route}
          />


          {/* User's current location */}

          {userLocation && (

            <Marker

              position={[

                userLocation.latitude,

                userLocation.longitude

              ]}

            >

              <Popup>

                <b>
                  You are here
                </b>

                <br />

                Your current location

              </Popup>

            </Marker>

          )}


          {/* Actual road route */}

          {route.length > 0 && (

            <Polyline

              positions={route}

              pathOptions={{

                color: "blue",

                weight: 6

              }}

            />

          )}


          {/* Default Bangalore marker */}

          {!selectedPoint &&
            !userLocation && (

              <Marker

                position={[

                  12.9716,

                  77.5946

                ]}

              >

                <Popup>

                  <b>
                    EV Charging Point
                  </b>

                  <br />

                  Bangalore

                </Popup>

              </Marker>

            )}


          {/* Selected charging point */}

          {selectedPoint && (

            <Marker

              position={[

                selectedPoint.latitude,

                selectedPoint.longitude

              ]}

            >

              <Popup>

                <b>

                  {selectedPoint.name ||
                    "Charging Point"}

                </b>


                <br />


                {selectedPoint.address}


                <br />


                {selectedPoint.city}


                <br />


                Charger:
                {" "}
                {selectedPoint.chargerType}


                <br />


                Speed:
                {" "}
                {selectedPoint.chargingSpeed}


                <br />


                Price:
                ₹{selectedPoint.price}/kWh

              </Popup>

            </Marker>

          )}

        </MapContainer>

      </section>


      {/* =====================================================
          SEARCH
      ===================================================== */}

      <section
        className="search-section"
        id="search"
      >

        <h1>
          Find an EV Charging Point
        </h1>


        <p>
          Search for charging stations near
          your location
        </p>


        <div className="search-box">

          <input

            type="text"

            placeholder="Enter your location"

            value={searchLocation}

            onChange={(e) =>
              setSearchLocation(
                e.target.value
              )
            }

          />


          <button
            onClick={
              searchChargingPoints
            }
          >

            Search

          </button>

        </div>

      </section>


      {/* =====================================================
          THREE CARDS
      ===================================================== */}

      <section className="charging-section">

        <h2>
          Nearby Charging Points
        </h2>


        <div className="charging-cards">


          {/* KORAMANGALA */}

          <div className="charging-card">

            <h3>
              EV Charger - Koramangala
            </h3>


            <p>
              Charging points near
              Koramangala
            </p>


            <button
              onClick={
                searchKoramangala
              }
            >

              View Details

            </button>

          </div>


          {/* HSR */}

          <div className="charging-card">

            <h3>
              EV Charger - HSR Layout
            </h3>


            <p>
              Charging points near HSR
              Layout
            </p>


            <button
              onClick={
                searchHSR
              }
            >

              View Details

            </button>

          </div>


          {/* VIEW ALL */}

          <div className="charging-card">

            <h3>
              View all the available
              charging points
            </h3>


            <p>
              View all charging points
              from our partners
            </p>


            <button
              onClick={
                viewAllChargingPoints
              }
            >

              View Details

            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH RESULTS
      ===================================================== */}

      {nearbyPoints.length > 0 && (

        <section
          className="all-charging-section"
        >

          <h2>

            Charging Points Near
            {" "}
            "{searchLocation}"

          </h2>


          <div
            className="all-charging-cards"
          >

            {nearbyPoints.map(
              (point) => (

                <div
                  className="charging-card"
                  key={point.id}
                >

                  <h3>
                    {point.name}
                  </h3>


                  <p>

                    <strong>
                      Address:
                    </strong>

                    {" "}

                    {point.address}

                  </p>


                  <p>

                    <strong>
                      City:
                    </strong>

                    {" "}

                    {point.city}

                  </p>


                  <p>

                    <strong>
                      Pincode:
                    </strong>

                    {" "}

                    {point.pincode}

                  </p>


                  <p>

                    <strong>
                      Charger Type:
                    </strong>

                    {" "}

                    {point.chargerType}

                  </p>


                  <p>

                    <strong>
                      Charging Speed:
                    </strong>

                    {" "}

                    {point.chargingSpeed}

                  </p>


                  <p>

                    <strong>
                      Price:
                    </strong>

                    {" "}

                    ₹{point.price}/kWh

                  </p>


                  <p>

                    <strong>
                      Available:
                    </strong>

                    {" "}

                    {point.availableFrom}

                    {" - "}

                    {point.availableTo}

                  </p>


                  <p>

                    <strong>
                      Location:
                    </strong>

                    {" "}

                    {point.latitude},

                    {" "}

                    {point.longitude}

                  </p>


                  <button

                    onClick={() =>
                      showOnMap(point)
                    }

                  >
                    Show on Map
                  </button>


                  <button

                    className="book-button"

                    onClick={() =>
                      bookChargingPoint(
                        point
                      )
                    }

                  >
                    Book Now
                  </button>


                </div>

              )
            )}

          </div>

        </section>

      )}


      {/* =====================================================
          NO RESULTS
      ===================================================== */}

      {searchLocation &&

        nearbyPoints.length === 0 &&

        !showChargingPoints && (

          <section
            className="all-charging-section"
          >

            <h2>
              No Charging Points Found
            </h2>


            <p>

              No charging point is
              available near
              "{searchLocation}".

            </p>

          </section>

        )}


      {/* =====================================================
          ALL DATABASE DATA
      ===================================================== */}

      {showChargingPoints && (

        <section
          className="all-charging-section"
        >

          <h2>
            All Available Charging Points
          </h2>


          <div
            className="all-charging-cards"
          >

            {chargingPoints.length === 0 ? (

              <p>
                No charging points available.
              </p>

            ) : (

              chargingPoints.map(
                (point) => (

                  <div
                    className="charging-card"
                    key={point.id}
                  >

                    <h3>
                      {point.name}
                    </h3>


                    <p>

                      <strong>
                        Address:
                      </strong>

                      {" "}

                      {point.address}

                    </p>


                    <p>

                      <strong>
                        City:
                      </strong>

                      {" "}

                      {point.city}

                    </p>


                    <p>

                      <strong>
                        Pincode:
                      </strong>

                      {" "}

                      {point.pincode}

                    </p>


                    <p>

                      <strong>
                        Charger Type:
                      </strong>

                      {" "}

                      {point.chargerType}

                    </p>


                    <p>

                      <strong>
                        Charging Speed:
                      </strong>

                      {" "}

                      {point.chargingSpeed}

                    </p>


                    <p>

                      <strong>
                        Price:
                      </strong>

                      {" "}

                      ₹{point.price}/kWh

                    </p>


                    <p>

                      <strong>
                        Available:
                      </strong>

                      {" "}

                      {point.availableFrom}

                      {" - "}

                      {point.availableTo}

                    </p>


                    <p>

                      <strong>
                        Location:
                      </strong>

                      {" "}

                      {point.latitude},

                      {" "}

                      {point.longitude}

                    </p>

<div className="card-actions">

  <button
    onClick={() =>
      showOnMap(point)
    }
  >
    Show on Map
  </button>

  <button
    className="book-button"
    onClick={() =>
      bookChargingPoint(point)
    }
  >
    Book Now
  </button>

</div>


                  </div>
                 

                )
                
              )

            )}

          </div>

        </section>

      )}

    </div>

  );

}


// =====================================================
// MAIN APP
// =====================================================




function App() {
  const location = useLocation();

  // PROVIDER LOGIN ROUTE
  if (location.pathname === "/provider-login") {
    return <ProviderAuth />;
  }

  // BOOKING ROUTE
  if (location.pathname === "/booking") {
    return <BookingPage />;
  }

  // HOME PAGE
  return <HomePage />;
}

export default App;

