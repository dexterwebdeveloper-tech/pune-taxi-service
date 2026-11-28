
import React from "react";
import "./Services.css";

const WHATSAPP_NUMBER = "919552525757";


const services = [
  {
    id: 1,
    title: "Innova Crysta On Rent in Pune",
    image: "/images/keyword/22.jpg",
    category: "PREMIUM CAR RENTAL",
    description:
      "Enjoy a comfortable and spacious journey with Innova Crysta on rent in Pune from Pune Taxi Services. Ideal for family vacations, corporate travel, airport transfers and outstation trips, our Innova Crysta rental service offers a convenient travel experience with professional driver assistance.",
    features: [
      "Spacious & Comfortable Interiors",
      "Local & Outstation Car Rental",
      "Family & Corporate Travel",
    ],
  },
  {
    id: 2,
    title: "Pune to Shirdi Cab",
    image: "/images/keyword/24.jpg",
    category: "PILGRIMAGE TRAVEL",
    description:
      "Plan a peaceful spiritual journey with Pune to Shirdi cab service from Pune Taxi Services. Travel comfortably to the Shri Sai Baba Temple with convenient doorstep pickup, flexible travel schedules and suitable vehicle options for family darshan, devotional trips and round-trip journeys.",
    features: [
      "Shri Sai Baba Temple Darshan",
      "One Way & Round Trip Options",
      "Convenient Doorstep Pickup",
    ],
  },
  {
    id: 3,
    title: "Pune to Mumbai Cab",
    image: "/images/keyword/25.jpg",
    category: "INTERCITY CAB SERVICE",
    description:
      "Experience convenient intercity travel with Pune to Mumbai cab service from Pune Taxi Services. Whether you are travelling for business meetings, airport transfers, family visits or weekend plans, choose suitable cab options with flexible pickup schedules and comfortable door-to-door transportation.",
    features: [
      "Mumbai Airport & City Transfers",
      "One Way & Round Trip Cabs",
      "Business & Personal Travel",
    ],
  },
  {
    id: 4,
    title: "Pune to Kolhapur Cab",
    image: "/images/keyword/37.jpg",
    category: "OUTSTATION TAXI SERVICE",
    description:
      "Travel comfortably from Pune to Kolhapur with Pune Taxi Services. Whether you are planning a family visit, business trip or pilgrimage to Mahalaxmi Temple, our cab service offers convenient pickup, comfortable vehicles and flexible one-way and round-trip travel options.",
    features: [
      "Mahalaxmi Temple Visit",
      "One Way & Round Trip Cabs",
      "Family & Business Travel",
    ],
  },
  {
    id: 5,
    title: "Pune to Alibaug Cab Service",
    image: "/images/keyword/51.jpg",
    category: "BEACH DESTINATION TRAVEL",
    description:
      "Plan a refreshing beach getaway with Pune to Alibaug cab service from Pune Taxi Services. Enjoy a comfortable road journey for family holidays, weekend trips and group outings. Choose convenient pickup arrangements, suitable vehicles and flexible travel options for your coastal vacation.",
    features: [
      "Alibaug Beach & Sightseeing",
      "Weekend & Family Getaways",
      "Convenient Pickup & Drop",
    ],
  },
  {
    id: 6,
    title: "Pune to Trimbakeshwar Cab Service",
    image: "/images/keyword/85.jpg",
    category: "PILGRIMAGE TAXI SERVICE",
    description:
      "Make your spiritual journey convenient with Pune to Trimbakeshwar cab service from Pune Taxi Services. Travel comfortably to the famous Trimbakeshwar Jyotirlinga Temple with convenient pickup arrangements, experienced drivers and suitable cab options for family pilgrimages and round-trip journeys.",
    features: [
      "Trimbakeshwar Jyotirlinga Darshan",
      "One Way & Round Trip Options",
      "Comfortable Family Travel",
    ],
  },
];


const Services = () => {
  const getBookingLink = (title) => {
    const message = `Hello Pune Taxi Services Team,

I am interested in ${title}.

Please share vehicle availability, rental charges and booking details.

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
            <h3> Service</h3>
          </div>
        </div>
      </section>

    <section className="pts-services">

      <div className="container">

        {/* SECTION HEADING */}

        <div className="pts-services-heading">

          <div className="pts-services-subtitle">
            <span />
            OUR PREMIUM SERVICES
            <span />
          </div>

          <h2>
            Travel Better With <span>Pune Taxi Services</span>
          </h2>

          <p>
            Discover convenient cab rental services for local travel,
            outstation journeys, pilgrimage tours and comfortable
            intercity transportation from Pune.
          </p>

        </div>

        {/* SERVICE CARDS */}

        <div className="row g-3">

          {services.map((service) => (

            <div
              className="col-12 col-md-4"
              key={service.id}
            >

              <article className="pts-service-card">

                {/* SERVICE IMAGE */}

                <div className="pts-service-image">

                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width="600"
                    height="400"
                  />

                  <div className="pts-service-category">

                    <i
                      className="fas fa-car-side"
                      aria-hidden="true"
                    />

                    {service.category}

                  </div>

                </div>

                {/* SERVICE CONTENT */}

                <div className="pts-service-content">

                  <h3>{service.title}</h3>

                  <div className="pts-service-divider" />

                  <p className="pts-service-description">
                    {service.description}
                  </p>

                  {/* SERVICE FEATURES */}

                  <ul className="pts-service-features">

                    {service.features.map((feature) => (

                      <li key={feature}>

                        <span className="pts-service-check">

                          <i
                            className="fas fa-check"
                            aria-hidden="true"
                          />

                        </span>

                        {feature}

                      </li>

                    ))}

                  </ul>

                  {/* BOOKING BUTTONS */}

                  <div className="pts-service-actions">

                    <a
                      href={getBookingLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pts-service-book"
                      aria-label={`Book ${service.title} on WhatsApp`}
                    >

                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      />

                      Book Now

                      <i
                        className="fas fa-arrow-right pts-book-arrow"
                        aria-hidden="true"
                      />

                    </a>

                    <a
                      href="tel:+919552525757"
                      className="pts-service-call"
                      aria-label={`Call for ${service.title}`}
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

      </div>
    </section>
          </>
  );
};

export default Services;
