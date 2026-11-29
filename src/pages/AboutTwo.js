
import React from "react";

const AboutTwo = () => {
  return (
    <section className="about-two">
      <div className="container">
        <div className="row">
          {/* Left Content */}
          <div className="col-xl-6">
            <div className="about-two__left">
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

                <h2 className="section-title__title title-animation">
                  Your Trusted Partner for Safe and Comfortable Taxi Rides
                </h2>
              </div>

              <p className="about-two__text-1">
                Welcome to Pune Taxi Service, your reliable travel partner
                for local and outstation journeys. We provide comfortable,
                affordable, and hassle-free taxi services with well-maintained
                vehicles and professional drivers. Whether you need an airport
                transfer, city ride, or long-distance trip, we make every
                journey safe and convenient.
              </p>

              <ul className="about-two__points list-unstyled">
                <li>
                  <div className="icon">
                    <span className="icon-checked"></span>
                  </div>
                  <p>Comfortable AC and Premium Cars</p>
                </li>

                <li>
                  <div className="icon">
                    <span className="icon-checked"></span>
                  </div>
                  <p>Local and Outstation Taxi Services</p>
                </li>

                <li>
                  <div className="icon">
                    <span className="icon-checked"></span>
                  </div>
                  <p>Affordable Pricing and Professional Drivers</p>
                </li>
              </ul>

            

              {/* Button and Contact */}
              <div className="about-two__btn-box-and-call-box">
                <div className="about-two__btn-box">
                  <a href="/about-us" className="about-two__btn thm-btn">
                    Read More
                    <span className="fas fa-arrow-right"></span>
                  </a>
                </div>

                <div className="about-two__call-box">
                  <div className="about-two__call-box-icon">
                    <span className="icon-call-2"></span>
                  </div>

                  <div className="about-two__call-box-content">
                    <p>Call Us Anytime</p>
                    <h4>
                      <a href="tel:+919552525757">
                        +91 95525 25757
                      </a>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="col-xl-6">
           
             <div className="about-two__img">
                  <img
                    src="/images/gallery/19.jpeg"
                    alt="Pune Taxi Service"
                  />
                </div>
           
            {/* <div
              className="about-two__right wow slideInRight"
              data-wow-delay="100ms"
              data-wow-duration="2500ms"
            >
              <div className="about-two__img-box">
                <div className="about-two__img">
                  <img
                    src="/images/gallery/15.jpeg"
                    alt="Pune Taxi Service"
                  />
                </div>

              </div>
            </div> */}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutTwo;
