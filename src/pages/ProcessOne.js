
import React from "react";

const ProcessOne = () => {
  const processSteps = [
    {
      title: "Choose Your Taxi",
      icon: "icon-car-wash",
      bgImage: "process-one-single-bg-1.jpg",
      delay: "100ms",
      animation: "fadeInLeft",
      description:
        "Select a comfortable vehicle that perfectly suits your travel needs, group size, and destination.",
    },
    {
      title: "Book Your Ride",
      icon: "icon-in-person",
      bgImage: "process-one-single-bg-2.jpg",
      delay: "300ms",
      animation: "fadeInLeft",
      description:
        "Contact our team to share your travel details and confirm your taxi booking quickly and easily.",
    },
    {
      title: "Confirm Your Pickup",
      icon: "icon-car-insurance",
      bgImage: "process-one-single-bg-3.jpg",
      delay: "500ms",
      animation: "fadeInRight",
      description:
        "Share your pickup location, date, and time. Our driver will arrive at your scheduled location.",
    },
    {
      title: "Enjoy Your Journey",
      icon: "icon-steering-wheel",
      bgImage: "process-one-single-bg-4.jpg",
      delay: "700ms",
      animation: "fadeInRight",
      description:
        "Sit back, relax, and enjoy a safe, smooth, and comfortable journey with our professional drivers.",
    },
  ];

  return (
    <section className="process-one process-two">
      <div className="container">

        {/* Section Title */}
        <div className="section-title text-center sec-title-animation animation-style2">
          <div className="section-title__tagline-box justify-content-center">
            <span className="section-title__tagline">
              How It Works
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            Book Your Taxi in Just 4 Easy Steps
          </h2>
        </div>

        {/* Process Steps */}
        <div className="row">
          {processSteps.map((step, index) => (
            <div
              className={`col-xl-3 col-lg-6 col-md-6 wow ${step.animation}`}
              data-wow-delay={step.delay}
              data-wow-duration="1500ms"
              key={index}
            >
              <div className="process-one__single">

                {/* Background Image */}
                <div
                  className="process-one__single-bg"
                  style={{
                    backgroundImage: `url(/images/backgrounds/${step.bgImage})`,
                  }}
                ></div>

                {/* Icon Box */}
                <div className="process-one__icon-box">
                  <div className="process-one__icon-shape"></div>

                  <div className="process-one__icon">
                    <span className={step.icon}></span>
                  </div>

                  <div className="process-one__count"></div>
                </div>

                {/* Content */}
                <h3 className="process-one__title">
                  {step.title}
                </h3>

                <p className="process-one__text">
                  {step.description}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessOne;
