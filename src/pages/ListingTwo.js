
import React from "react";

const ListingTwo = () => {
  const cars = [
    {
      id: 1,
      name: "Kia Carens",
      category: "Premium Family MUV",
      seats: "6+1 Seater",
      luggage: "Spacious Luggage",
      price: "On Request",
      image: "Kia-Carens.jpg",
      tag: "Family Travel",
    },
    {
      id: 2,
      name: "Maruti Ertiga",
      category: "Comfortable MUV",
      seats: "6+1 Seater",
      luggage: "Standard Luggage",
      price: "On Request",
      image: "Maruti-Ertiga.jpg",
      tag: "Popular Choice",
    },
    {
      id: 3,
      name: "Toyota Innova Crysta",
      category: "Luxury Premium MUV",
      seats: "7+1 Seater",
      luggage: "Large Luggage",
      price: "On Request",
      image: "Innova-Crysta.jpg",
      tag: "Premium Comfort",
    },
  ];

  const whatsappLink =
    "https://wa.me/919552525757?text=Hello%20Pune%20Taxi%20Service%2C%20I%20am%20interested%20in%20booking%20a%20vehicle.%20Please%20share%20the%20details.";

  return (
    <section className="listing-two pune-fleet">
      <div className="container">

        {/* Section Title */}
        <div className="section-title text-center sec-title-animation animation-style1">

          <div className="section-title__tagline-box justify-content-center">
            <span className="section-title__tagline">
              <span className="fleet-dot"></span>
              OUR VEHICLE FLEET
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            Find the Perfect Ride <br />
            for Every Journey
          </h2>

          <p className="fleet-section-description">
            From comfortable family trips to premium outstation journeys,
            choose from our range of well-maintained vehicles and enjoy
            a smooth and convenient travel experience.
          </p>
        </div>

        {/* Vehicle Listing Grid */}
        <div className="row">
          {cars.map((car, index) => (
            <div
              className="col-12 col-md-6 col-lg-4 mb-4"
              key={car.id}
            >
              <div className="listing-two__single pune-fleet-card">

                {/* Vehicle Image */}
                <div className="listing-two__img-box">
                  <div className="listing-two__img">
                    <img
                      src={`/images/fleet/${car.image}`}
                      alt={car.name}
                    />
                  </div>

                  <span className="fleet-category">
                    {car.tag}
                  </span>
                </div>

                {/* Vehicle Content */}
                <div className="listing-two__content">

                  <p className="listing-two__sub-title">
                    {car.category}
                  </p>

                  <h3 className="listing-two__title">
                    {car.name}
                  </h3>

                  {/* Vehicle Features */}
                  <div className="fleet-features">
                    <div className="fleet-feature">
                      <span className="icon-users"></span>
                      <span>{car.seats}</span>
                    </div>

                    <div className="fleet-feature">
                      <span className="icon-briefcase"></span>
                      <span>{car.luggage}</span>
                    </div>

                    <div className="fleet-feature">
                      <span className="icon-car"></span>
                      <span>AC Vehicle</span>
                    </div>
                  </div>

                  <div className="fleet-divider"></div>

                  {/* Price and Booking */}
                  <div className="listing-two__price-and-btn">

                    <div className="listing-two__price-box">
                      <span>Rental Price</span>
                      <p>{car.price}</p>
                    </div>

                    <div className="listing-two__btn-box">
                      <a
                        href={`${whatsappLink}&vehicle=${encodeURIComponent(car.name)}`}
                        className="thm-btn fleet-book-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Book Now
                        <span className="fas fa-arrow-right"></span>
                      </a>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <div className="fleet-bottom-cta text-center">
          <p>
            Need help choosing the right vehicle for your journey?
          </p>

          <a
            href={whatsappLink}
            className="thm-btn fleet-contact-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
            <span className="fas fa-arrow-right"></span>
          </a>
        </div> */}

      </div>
    </section>
  );
};

export default ListingTwo;
