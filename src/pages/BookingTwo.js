
import React, { useState } from "react";

const BookingTwo = () => {
  const [bookingData, setBookingData] = useState({
    pickup: "",
    dropoff: "",
    carType: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData({
      ...bookingData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Booking Details:", bookingData);

    alert("Your booking request has been submitted!");
  };

  return (
    <section className="booking-two">
      <div className="container">
        <div className="row">

          {/* Left Booking Form */}
          <div className="col-xl-7 col-lg-6">
            <div className="booking-two__left">
              <div className="booking-one__content">

                <div className="booking-one__title-box">
                  <div
                    className="booking-one__title-shape"
                    style={{
                      backgroundImage:
                        "url(/images/shapes/book-one-title-shape-1.png)",
                    }}
                  ></div>

                  <h3 className="booking-one__title">
                    Book a car
                  </h3>
                </div>

                <form
                  className="contact-form-validated booking-one__form"
                  onSubmit={handleSubmit}
                >
                  <div className="row">

                    {/* Pickup Location */}
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="booking-one__input-box">
                        <p className="booking-one__input-title">
                          <span className="icon-pin-2"></span>
                          Pickup
                        </p>

                        <div className="select-box">
                          <select
                            className="selectmenu wide"
                            name="pickup"
                            value={bookingData.pickup}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Enter a Location</option>
                            <option value="Location 01">Enter a Location 01</option>
                            <option value="Location 02">Enter a Location 02</option>
                            <option value="Location 03">Enter a Location 03</option>
                            <option value="Location 04">Enter a Location 04</option>
                            <option value="Location 05">Enter a Location 05</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Drop Location */}
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="booking-one__input-box">
                        <p className="booking-one__input-title">
                          <span className="icon-pin-2"></span>
                          Drop of
                        </p>

                        <div className="select-box">
                          <select
                            className="selectmenu wide"
                            name="dropoff"
                            value={bookingData.dropoff}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Enter a Location</option>
                            <option value="Location 01">Enter a Location 01</option>
                            <option value="Location 02">Enter a Location 02</option>
                            <option value="Location 03">Enter a Location 03</option>
                            <option value="Location 04">Enter a Location 04</option>
                            <option value="Location 05">Enter a Location 05</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Car Type */}
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="booking-one__input-box">
                        <p className="booking-one__input-title">
                          <span className="icon-cuv"></span>
                          Your car type
                        </p>

                        <div className="select-box">
                          <select
                            className="selectmenu wide"
                            name="carType"
                            value={bookingData.carType}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Your Car Type</option>
                            <option value="Car Type 01">Your Car Type 01</option>
                            <option value="Car Type 02">Your Car Type 02</option>
                            <option value="Car Type 03">Your Car Type 03</option>
                            <option value="Car Type 04">Your Car Type 04</option>
                            <option value="Car Type 05">Your Car Type 05</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Booking Date */}
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="booking-one__input-box">
                        <p className="booking-one__input-title">
                          <span className="icon-date"></span>
                          Date
                        </p>

                        <input
                          type="date"
                          name="date"
                          value={bookingData.date}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="col-xl-12">
                      <div className="booking-one__btn-box">
                        <button type="submit" className="thm-btn">
                          Book Now
                          <span className="fas fa-arrow-right"></span>
                        </button>
                      </div>
                    </div>

                  </div>
                </form>

                <div className="result"></div>

              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-xl-5 col-lg-6">
            <div className="booking-two__right">
              <div className="booking-two__img reveal">
                <img
                  src="/images/resources/booking-two-img-1.jpg"
                  alt="Car booking"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingTwo;
