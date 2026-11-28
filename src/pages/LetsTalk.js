
import React from "react";

const LetsTalk = () => {
  return (
    <section className="lets-talk">

      {/* Background Image */}
      <div
        className="lets-talk__bg"
        style={{
          backgroundImage:
            "url(/images/backgrounds/lets-talk-bg.jpg)",
        }}
      ></div>

      <div className="container">
        <div className="lets-talk__inner">

          {/* Title */}
          <div className="lets-talk__title text-white">
            <p className="text-white">Your Journey, Our Responsibility</p>
            <h2>Looking for a Comfortable Ride in Pune?</h2>
          </div>

          {/* Buttons */}
          <div className="lets-talk__btn-boxes">

            <div className="lets-talk__btn-1">
              <a href="/contact-us" className="thm-btn">
                Contact-Us
                <span className="fas fa-arrow-right"></span>
              </a>
            </div>

            <div className="lets-talk__btn-2">
              <a
                href="https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20want%20to%20book%20a%20taxi."
                className="thm-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Your Taxi
                <span className="fas fa-arrow-right"></span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsTalk;
