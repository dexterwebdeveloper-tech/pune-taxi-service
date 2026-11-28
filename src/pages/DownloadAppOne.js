
import React from "react";

const DownloadAppOne = () => {
  return (
    <section className="download-app-one">

      {/* Background Image */}
      <div
        className="download-app-one__bg jarallax"
        data-jarallax
        data-speed="0.2"
        data-img-position="50% 0%"
        style={{
          backgroundImage:
            "url(/images/backgrounds/download-app-one-bg.jpg)",
        }}
      ></div>

      <div className="container">
        <div className="download-app-one__inner">
          <div className="row">

            {/* Left Content */}
            <div className="col-xl-7 col-lg-7">
              <div className="download-app-one__content sec-title-animation animation-style2">

                <p className="download-app-one__sub-title">
                  Travel With Comfort & Confidence
                </p>

                <h2 className="download-app-one__title title-animation">
                  Your Journey Begins <br />
                  With Pune Taxi Service
                </h2>

                <p className="download-app-one__text">
                  Looking for a reliable taxi in Pune? Whether it's a
                  local ride, airport transfer, family trip, or outstation
                  journey, we are here to make your travel comfortable,
                  convenient, and hassle-free.
                </p>

                {/* Booking Buttons */}
                {/* <div className="download-app-one__google-and-app-store">

                  <a
                    href="https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20taxi.%20Please%20share%20the%20details."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="fas fa-calendar-check"></span>
                    Book Your Taxi
                  </a>

                  <a href="tel:+919552525757">
                    <span className="fas fa-phone-alt"></span>
                    Call Us Now
                  </a>

                </div> */}
              </div>
            </div>

            {/* Right Images */}
            <div className="col-xl-5 col-lg-5">
          
<div className="download-app-one__google-and-app-store text-white">

  <a
    href="https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20taxi."
    target="_blank"
    rel="noopener noreferrer"
    className="taxi-white-btn"
  >
    <span className="fas fa-calendar-check"></span>
    Book Your Taxi
  </a>

  <a
    href="tel:+919552525757"
    className="taxi-white-btn"
  >
    <span className="fas fa-phone-alt"></span>
    Call Us Now
  </a>

</div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadAppOne;
