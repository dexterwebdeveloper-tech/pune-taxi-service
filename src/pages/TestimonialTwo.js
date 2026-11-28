
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const TestimonialTwo = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mr. Rahul Sharma",
      role: "Business Traveller",
      image: "testimonial-2-1.jpg",
      review:
        "I had a wonderful experience with Pune Taxi Service. The cab was clean and comfortable, and the driver was professional and punctual. Highly recommended for city travel.",
    },
    {
      id: 2,
      name: "Ms. Priya Deshmukh",
      role: "Regular Customer",
      image: "testimonial-2-2.jpg",
      review:
        "Excellent taxi service in Pune! Booking was simple, the vehicle was well-maintained, and the overall journey was smooth and stress-free. I would definitely book again.",
    },
    {
      id: 3,
      name: "Mr. Amit Patil",
      role: "Outstation Traveller",
      image: "testimonial-2-3.jpg",
      review:
        "We booked a taxi for an outstation trip and had a very comfortable journey. The driver was polite, experienced, and drove safely throughout the trip.",
    },
    {
      id: 4,
      name: "Ms. Sneha Kulkarni",
      role: "Family Traveller",
      image: "testimonial-2-4.jpg",
      review:
        "Very good experience with Pune Taxi Service. The vehicle was spacious and comfortable for our family. The service made our journey convenient and enjoyable.",
    },
    {
      id: 5,
      name: "Mr. Sagar Joshi",
      role: "Airport Traveller",
      image: "testimonial-2-5.jpg",
      review:
        "I booked an airport pickup and was impressed with the timely service. The driver was courteous, and the ride was comfortable. Great option for airport transfers.",
    },
    {
      id: 6,
      name: "Ms. Neha More",
      role: "Local Traveller",
      image: "testimonial-2-6.jpg",
      review:
        "A reliable and convenient taxi service in Pune. The booking process was easy, the car was clean, and the overall experience was excellent. Thank you for the great service!",
    },
  ];

  return (
    <section className="testimonial-two">

      {/* Background Shapes */}
      <div className="testimonial-two__shape-1 float-bob-y">
        <img
          src="/images/shapes/testimonial-two-shape-1.png"
          alt=""
        />
      </div>

      <div className="testimonial-two__shape-2 float-bob-x">
        <img
          src="/images/shapes/testimonial-two-shape-2.png"
          alt=""
        />
      </div>

      <div className="container">

        {/* Section Title */}
        <div className="section-title text-left sec-title-animation animation-style2">

          <div className="section-title__tagline-box">
            <span className="section-title__tagline">
              Customer Reviews
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            What Our Customers Say <br />
            About Pune Taxi Service
          </h2>

        </div>

        {/* Testimonial Carousel */}
        <div className="testimonial-two__carousel">

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={3}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              576: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
          >

            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>

                <div className="item">
                  <div className="testimonial-two__single">

                    {/* Quote Icon */}
                    <div className="testimonial-two__quote">
                      <span className="icon-quote"></span>
                    </div>

                    {/* Client Image */}
                    {/* <div className="testimonial-two__img">
                      <img
                        src={`/images/testimonial/${testimonial.image}`}
                        alt={testimonial.name}
                      />
                    </div> */}

                    {/* Review Text */}
                    <p className="testimonial-two__text">
                      {testimonial.review}
                    </p>

                    {/* Client Information */}
                    <div className="testimonial-two__client-info">

                      <div className="testimonial-two__client-content">
                        <h4 className="testimonial-two__client-name">
                          {testimonial.name}
                        </h4>

                        <p className="testimonial-two__client-sub-title">
                          {testimonial.role}
                        </p>
                      </div>

                      {/* Star Rating */}
                      <div className="testimonial-two__rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            className="icon-star"
                            key={star}
                          ></span>
                        ))}
                      </div>

                    </div>

                  </div>
                </div>

              </SwiperSlide>
            ))}

          </Swiper>

        </div>

      </div>
    </section>
  );
};

export default TestimonialTwo;
