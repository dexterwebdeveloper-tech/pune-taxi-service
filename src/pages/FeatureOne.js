
import React from "react";

const FeatureOne = () => {
  return (
    <section className="feature-one">
      <div className="container">
        <div className="feature-one__inner">
          <div className="row">

            {/* First Feature - Local Taxi */}
            <div className="col-xl-6 col-lg-6">
              <div
                className="feature-one__inner-single wow slideInLeft"
                data-wow-delay="100ms"
                data-wow-duration="2500ms"
              >
                <div
                  className="feature-one__inner-single-bg"
                  style={{
                    backgroundImage:
                      "url(/images/backgrounds/feature-one-bg-1.jpg)",
                  }}
                ></div>

                <h3 className="feature-one__inner-title">
                  Need a Taxi <br />
                  in Pune City?
                </h3>

                <p className="feature-one__inner-text">
                  Travel around Pune with ease and comfort. Book a
                  reliable taxi for shopping, office commutes, family
                  outings, and everyday travel at your convenience.
                </p>

                <div className="feature-one__inner-btn-box">
                  <a
                    href="https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20need%20a%20taxi%20for%20local%20travel%20in%20Pune."
                    className="thm-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book Local Taxi
                    <span className="fas fa-arrow-right"></span>
                  </a>
                </div>
              </div>
            </div>

            {/* Second Feature - Outstation Travel */}
            <div className="col-xl-6 col-lg-6">
              <div
                className="feature-one__inner-single feature-one__inner-single--two wow slideInRight"
                data-wow-delay="100ms"
                data-wow-duration="2500ms"
              >
                <div
                  className="feature-one__inner-single-bg"
                  style={{
                    backgroundImage:
                      "url(/images/backgrounds/feature-one-bg-2.jpg)",
                  }}
                ></div>

                <h3 className="feature-one__inner-title">
                  Planning an <br />
                  Outstation Trip?
                </h3>

                <p className="feature-one__inner-text">
                  Explore destinations beyond Pune with comfortable
                  outstation taxi services. Enjoy convenient airport
                  transfers, weekend getaways, and long-distance journeys.
                </p>

                <div className="feature-one__inner-btn-box">
                  <a
                    href="https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20want%20to%20book%20an%20outstation%20taxi."
                    className="thm-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Plan Your Trip
                    <span className="fas fa-arrow-right"></span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureOne;
