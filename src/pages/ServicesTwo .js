
import React from "react";

const ServicesTwo = () => {
  const services = [
    {
      title: "Local Taxi Service",
      icon: "icon-taxi",
      delay: "100ms",
      animation: "fadeInLeft",
      description:
        "Enjoy convenient and comfortable local taxi services for daily travel, shopping, business meetings, and city sightseeing across Pune.",
    },
    {
      title: "Outstation Taxi Service",
      icon: "icon-car",
      delay: "200ms",
      animation: "fadeInLeft",
      description:
        "Travel comfortably to nearby cities and destinations with our reliable outstation taxi services at affordable prices.",
    },
    {
      title: "Airport Transfer",
      icon: "icon-sport-car-1",
      delay: "300ms",
      animation: "fadeInRight",
      description:
        "Enjoy hassle-free pickup and drop services to and from Pune Airport with comfortable vehicles and professional drivers.",
    },
    {
      title: "Corporate Taxi Service",
      icon: "icon-car-insurance",
      delay: "400ms",
      animation: "fadeInRight",
      description:
        "Reliable transportation solutions for corporate employees, business meetings, office transfers, and professional travel.",
    },
  ];

  return (
    <section className="services-two">
      <div className="services-two__shape-1"></div>
      <div className="services-two__shape-2"></div>

      <div className="container">

        {/* Section Title */}
        <div className="section-title text-center sec-title-animation animation-style1">
          <div className="section-title__tagline-box justify-content-center">
            {/* <div className="section-title__tagline-shape">
              <img
                src="/images/shapes/section-title-tagline-shape-1.png"
                alt=""
              />
            </div> */}

            <span className="section-title__tagline">
              Our Taxi Services
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            Reliable Taxi Services <br />
            For Every Journey
          </h2>
        </div>

        {/* Services List */}
        <div className="row">
          {services.map((service, index) => (
            <div
              className={`col-xl-3 col-lg-6 col-md-6 wow ${service.animation}`}
              data-wow-delay={service.delay}
              data-wow-duration="1500ms"
              key={index}
            >
              <div className="services-two__single">

                <div className="services-two__single-shape-1"></div>
                <div className="services-two__single-shape-2"></div>
                <div className="services-two__single-shape-3"></div>

                <div className="services-two__count"></div>

                <div className="services-two__icon">
                  <span className={service.icon}></span>
                </div>

                <h3 className="services-two__title">
                  <a href="/services">
                    {service.title}
                  </a>
                </h3>

                <p className="services-two__text">
                  {service.description}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesTwo;
