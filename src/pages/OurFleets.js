
import React from "react";
import "./OurFleets.css";

const WHATSAPP_NUMBER = "919552525757";
const CONTACT_NUMBER = "+919552525757";


const vehicles = [
  {
    id: 1,
    name: "Swift Dzire",
    category: "Sedan",
    image: "/images/fleet/Swift-Dzire.jpg",
    seats: "4 + 1",
    luggage: "2 Bags",
    ac: "AC",
    description:
      "An economical and comfortable sedan for Pune local travel, airport transfers, business trips and outstation journeys.",
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    category: "MUV",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    seats: "6 + 1",
    luggage: "3 Bags",
    ac: "AC",
    description:
      "A spacious and convenient family car for weekend getaways, pilgrimage tours, airport transfers and outstation travel.",
  },
  {
    id: 3,
    name: "Hyundai Aura",
    category: "Sedan",
    image: "/images/fleet/Aura-Hyundai.jpg",
    seats: "4 + 1",
    luggage: "2 Bags",
    ac: "AC",
    description:
      "A stylish and comfortable sedan suitable for city rides, corporate travel, airport pickup and long-distance journeys.",
  },
  {
    id: 4,
    name: "Maruti Suzuki Ciaz",
    category: "Premium Sedan",
    image: "/images/fleet/Maruti-Suzuki-Ciaz.jpg",
    seats: "4 + 1",
    luggage: "3 Bags",
    ac: "AC",
    description:
      "Experience premium sedan comfort with spacious interiors for executive travel, family trips and intercity transportation.",
  },
  {
    id: 5,
    name: "Toyota Rumion",
    category: "MUV",
    image: "/images/fleet/Toyota-Rumion.jpg",
    seats: "6 + 1",
    luggage: "3 Bags",
    ac: "AC",
    description:
      "A versatile family vehicle offering comfortable seating for sightseeing, religious tours, holidays and outstation journeys.",
  },
  {
    id: 6,
    name: "Kia Carens",
    category: "Premium MUV",
    image: "/images/fleet/Kia-Carens.jpg",
    seats: "6 + 1",
    luggage: "3 Bags",
    ac: "AC",
    description:
      "Enjoy modern interiors and comfortable seating for family vacations, corporate transfers and premium outstation travel.",
  },
  {
    id: 7,
    name: "Toyota Innova",
    category: "MUV",
    image: "/images/fleet/Innova.jpg",
    seats: "6 / 7 + 1",
    luggage: "4 Bags",
    ac: "AC",
    description:
      "A dependable travel companion for family outings, pilgrimage packages, corporate journeys and long-distance road trips.",
  },
  {
    id: 8,
    name: "Innova Crysta",
    category: "Premium MUV",
    image: "/images/fleet/Innova-Crysta.jpg",
    seats: "6 / 7 + 1",
    luggage: "4 Bags",
    ac: "AC",
    description:
      "Experience premium comfort and spacious interiors for executive transportation, family holidays and luxury outstation journeys.",
  },
  {
    id: 9,
    name: "Tempo Traveller",
    category: "Group Travel",
    image: "/images/fleet/Tempo-Traveller.jpg",
    seats: "9 - 26",
    luggage: "Varies",
    ac: "AC",
    description:
      "An ideal group travel option for family tours, corporate outings, wedding transportation, picnics and pilgrimage packages.",
  },
  {
    id: 10,
    name: "Force Urbania",
    category: "Luxury Group Travel",
    image: "/images/fleet/Urbania-Bus.jpg",
    seats: "9 - 17",
    luggage: "Varies",
    ac: "AC",
    description:
      "Discover premium group transportation with modern interiors, comfortable seating and a refined travel experience for longer journeys.",
  },
  {
    id: 11,
    name: "Mini Bus",
    category: "Group Transportation",
    image: "/images/fleet/Mini-Bus.jpg",
    seats: "17 - 32",
    luggage: "Varies",
    ac: "AC",
    description:
      "Convenient group transportation for corporate events, school picnics, wedding functions, family tours and organised travel programmes.",
  },
];


const OurFleets = () => {
  const getBookingLink = (vehicle) => {
    const message = `Hello Pune Taxi Services Team,

I want to book a vehicle for my upcoming trip.

Vehicle: ${vehicle.name}
Seating: ${vehicle.seats}

Please share vehicle availability, rental charges, vehicle photos and booking details.

Thank you!`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
  <>
  

   <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>Our Fleets</h3>
          </div>
        </div>
      </section>

    <section className="pts-fleet-section">
      <div className="container">

        {/* SECTION HEADING */}

    
        {/* FLEET CARDS */}

        <div className="row g-3 justify-content-center">

          {vehicles.map((vehicle) => (

            <div
              className="col-12 col-md-4"
              key={vehicle.id}
            >

              <article className="pts-fleet-card">

                {/* VEHICLE IMAGE */}

                <div className="pts-fleet-image">

                  <span className="pts-fleet-category">
                    {vehicle.category}
                  </span>

                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} on rent in Pune`}
                    loading="lazy"
                    width="600"
                    height="350"
                  />

                </div>

                {/* VEHICLE CONTENT */}

                <div className="pts-fleet-content">

                  <div className="pts-fleet-title">

                    <h3>{vehicle.name}</h3>

                    <span className="pts-fleet-ac">
                      <i
                        className="fas fa-snowflake"
                        aria-hidden="true"
                      />
                      {vehicle.ac}
                    </span>

                  </div>

                  <div className="pts-fleet-divider" />

                  <p className="pts-fleet-description">
                    {vehicle.description}
                  </p>

                  {/* VEHICLE SPECIFICATIONS */}

                  <div className="pts-fleet-specifications">

                    <div className="pts-fleet-spec">

                      <i
                        className="fas fa-users"
                        aria-hidden="true"
                      />

                      <div>
                        <span>Seating</span>
                        <strong>{vehicle.seats}</strong>
                      </div>

                    </div>

                    <div className="pts-fleet-spec">

                      <i
                        className="fas fa-suitcase"
                        aria-hidden="true"
                      />

                      <div>
                        <span>Luggage</span>
                        <strong>{vehicle.luggage}</strong>
                      </div>

                    </div>

                    <div className="pts-fleet-spec">

                      <i
                        className="fas fa-user-tie"
                        aria-hidden="true"
                      />

                      <div>
                        <span>Service</span>
                        <strong>Driver</strong>
                      </div>

                    </div>

                  </div>

                  {/* BOOKING BUTTONS */}

                  <div className="pts-fleet-actions">

                    <a
                      href={getBookingLink(vehicle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pts-fleet-book-btn"
                      aria-label={`Book ${vehicle.name} on WhatsApp`}
                    >

                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      />

                      Book Now

                      <i
                        className="fas fa-arrow-right pts-fleet-arrow"
                        aria-hidden="true"
                      />

                    </a>

                    <a
                      href={`tel:${CONTACT_NUMBER}`}
                      className="pts-fleet-call-btn"
                      aria-label={`Call to book ${vehicle.name}`}
                    >

                      <i
                        className="fas fa-phone-alt"
                        aria-hidden="true"
                      />

                    </a>

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

        <p className="pts-fleet-note">
          Vehicle availability, seating configurations and luggage
          capacity are subject to the selected vehicle model.
          Please confirm your requirements before booking.
        </p>

      </div>
    </section>
  </>
  );
};

export default OurFleets;
