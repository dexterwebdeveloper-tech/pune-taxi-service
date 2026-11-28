
import React, { useEffect, useRef, useState } from "react";

const CounterTwo = () => {
  const [startCounter, setStartCounter] = useState(false);
  const sectionRef = useRef(null);

  const counters = [
    {
      count: 100,
      suffix: "+",
      icon: "icon-car",
      title: "Available Vehicles",
      delay: "100ms",
      animation: "fadeInLeft",
    },
    {
      count: 5000,
      suffix: "+",
      icon: "icon-mileage",
      title: "Happy Customers",
      delay: "200ms",
      animation: "fadeInLeft",
    },
    {
      count: 10000,
      suffix: "+",
      icon: "icon-range",
      title: "Successful Trips",
      delay: "300ms",
      animation: "fadeInRight",
    },
    {
      count: 50,
      suffix: "+",
      icon: "icon-pin-2",
      title: "Travel Destinations",
      delay: "400ms",
      animation: "fadeInRight",
    },
  ];

  // Detect when counter section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounter(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="counter-two" ref={sectionRef}>
      <div className="container">
        <div className="counter-two__inner">
          <ul className="list-unstyled counter-two__list">

            {counters.map((item, index) => (
              <li
                className={`wow ${item.animation}`}
                data-wow-delay={item.delay}
                data-wow-duration="1500ms"
                key={index}
              >
                <div className="counter-two__single">

                  <div className="counter-two__shape-1"></div>
                  <div className="counter-two__shape-2"></div>

                  <div className="counter-two__single-inner">

                    {/* Icon */}
                    <div className="counter-two__icon">
                      <span className={item.icon}></span>
                    </div>

                    {/* Animated Counter */}
                    <div className="counter-two__count-box">
                      <h3 className="odometer">
                        <CounterNumber
                          target={item.count}
                          start={startCounter}
                        />
                      </h3>

                      <span>{item.suffix}</span>
                    </div>

                    {/* Title */}
                    <p className="counter-two__count-text">
                      {item.title}
                    </p>

                  </div>
                </div>
              </li>
            ))}

          </ul>
        </div>
      </div>
    </section>
  );
};

// Counter Animation Component
const CounterNumber = ({ target, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      // Smooth ease-out animation
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    const animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, target]);

  return <>{count.toLocaleString("en-IN")}</>;
};

export default CounterTwo;
