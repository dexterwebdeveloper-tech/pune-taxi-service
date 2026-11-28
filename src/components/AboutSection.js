
import React from "react";
import VisionMission from "./VisionMission";

const AboutOne = () => {
  const highlights = [
    {
      title: "Innova Crysta Taxi Services in Pune",
      percent: "100%",
    },
    {
      title: "Airport, Local & Outstation Cab Services",
      percent: "100%",
    },
  ];

  return (
    <>
      {/* PAGE HEADER */}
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
            <h3>About Pune Taxi Service</h3>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-one about-page p-0 py-2">
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT SIDE */}
            <div className="col-xl-6">
              <div
                className="about-"
                data-wow-delay="100ms"
                data-wow-duration="2500ms"
              >
                <div className="about--box">

                  <div className="ab img-fluid">
                    <img
                      src="/images/gallery/15.jpeg"
                      className="img-fluid"
                      alt="Toyota Innova Crysta Taxi Service in Pune"
                      loading="lazy"
                    />
                  </div>

                  {/* BOOKING HIGHLIGHT */}
                  {/* 
                  <div className="about-one__experience">
                    <div className="about-one__experience-count">
                      <h3>24</h3>
                      <span>/7</span>
                    </div>

                    <p className="about-one__experience-text">
                      Taxi Booking <br />
                      Assistance
                    </p>
                  </div>
                  */}

                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-xl-6">
              <div className="about-one__right">

                {/* SECTION TITLE */}
                <div className="section-title text-left sec-title-animation animation-style1">
                  <div className="section-title__tagline-box">

                    {/* <div className="section-title__tagline-shape">
                      <img
                        src="/images/shapes/section-title-tagline-shape-1.png"
                        alt=""
                      />
                    </div> */}

                    <span className="section-title__tagline">
                      About Pune Taxi Service
                    </span>
                  </div>

{/*  <h2 className="section-title__title title-animation">
                    Pune Taxi Service – Reliable Innova
                    Crysta & Car Rental Services in Pune
                  </h2> */}

                  <h2 className="section-title__title title-animation">
                    Pune Taxi Service 
                  </h2>
                </div>

                {/* INTRODUCTION */}
                <p className="about-one__text-1">
                  Book Toyota Innova Crysta in Pune for
                  Comfortable Local Travel, Airport Transfers
                  and Outstation Journeys.
                </p>

                {/* COMPANY DESCRIPTION */}
                <p className="about-one__text-2">
                  Pune Taxi Service provides convenient
                  and comfortable taxi booking services
                  across Pune, Pimpri-Chinchwad and
                  surrounding areas. We specialize in
                  Toyota Innova Crysta taxi services for
                  families, business travellers, tourists
                  and group journeys.
                  <br />
                  <br />

                  Looking for an Innova Crysta on rent
                  in Pune? Choose a spacious and
                  comfortable vehicle for local
                  sightseeing, Pune Airport pickup and
                  drop, railway station transfers,
                  corporate travel, family vacations
                  and long-distance outstation trips.
                  <br />
                  <br />

                  Our taxi services are suitable for
                  popular routes such as Pune to Mumbai,
                  Pune to Mumbai Airport, Pune to
                  Mahabaleshwar, Pune to Lonavala,
                  Pune to Shirdi, Pune to Nashik and
                  other destinations across Maharashtra.
                  <br />
                  <br />

                  Whether you need an Innova Crysta
                  for a family holiday, wedding
                  transportation, business meeting,
                  airport transfer or an outstation
                  tour, we help you arrange a suitable
                  taxi according to your travel
                  requirements.
                  <br />
                  <br />

                  With easy booking assistance,
                  suitable vehicle options and
                  customer-focused service, Pune Taxi
                  Service aims to make every journey
                  smooth, convenient and comfortable.
                </p>

                {/* SERVICE HIGHLIGHTS */}
                {/* 
                <ul className="about-one__progress-box list-unstyled">
                  {highlights.map((item, index) => (
                    <li key={index}>
                      <div className="about-one__progress">

                        <h4 className="about-one__progress-title text-dark">
                          {item.title}
                        </h4>

                        <div className="bar">
                          <div
                            className="bar-inner count-bar"
                            data-percent={item.percent}
                            style={{
                              width: item.percent,
                            }}
                          >
                            <div className="count-text">
                              {item.percent}
                            </div>
                          </div>
                        </div>

                      </div>
                    </li>
                  ))}
                </ul>
                */}

                {/* CONTACT & BOOKING */}
                <div className="about-one__btn-box-and-call-box">

                  <div className="about-one__btn-box">
                    <a
                      href="/contact-us"
                      className="about-one__btn thm-btn"
                    >
                      Book Your Taxi
                      <span className="fas fa-arrow-right"></span>
                    </a>
                  </div>

                  <div className="about-one__call-box">

                    <div className="about-one__call-box-icon">
                      <span className="icon-call-2"></span>
                    </div>

                    <div className="about-one__call-box-content">
                      <p>Call for Innova Crysta Booking</p>

                      <h4 className="text-dark">
                        <a
                          href="tel:+919552525757"
                          className="text-dark"
                        >
                          +91 9552525757
                        </a>
                      </h4>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <VisionMission />
    </>
  );
};

export default AboutOne;
