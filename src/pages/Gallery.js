
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import "./Gallery.css";


const galleryImages = [
  // {
  //   id: 1,
  //   image: "/images/fleet/Aura-Hyundai.jpg",
  //   title: "Hyundai Aura",
  //   category: "Sedan",
  // },
  // {
  //   id: 2,
  //   image: "/images/fleet/Innova.jpg",
  //   title: "Toyota Innova",
  //   category: "SUV",
  // },
  // {
  //   id: 3,
  //   image: "/images/fleet/Innova-Crysta.jpg",
  //   title: "Toyota Innova Crysta",
  //   category: "Premium SUV",
  // },
  // {
  //   id: 4,
  //   image: "/images/fleet/Kia-Carens.jpg",
  //   title: "Kia Carens",
  //   category: "Family Travel",
  // },
  // {
  //   id: 5,
  //   image: "/images/fleet/Maruti-Ertiga.jpg",
  //   title: "Maruti Ertiga",
  //   category: "MPV",
  // },
  // {
  //   id: 6,
  //   image: "/images/fleet/Maruti-Suzuki-Ciaz.jpg",
  //   title: "Maruti Suzuki Ciaz",
  //   category: "Sedan",
  // },
  // {
  //   id: 7,
  //   image: "/images/fleet/Mini-Bus.jpg",
  //   title: "Mini Bus",
  //   category: "Group Travel",
  // },
  // {
  //   id: 8,
  //   image: "/images/fleet/Swift-Dzire.jpg",
  //   title: "Maruti Swift Dzire",
  //   category: "Sedan",
  // },
  // {
  //   id: 9,
  //   image: "/images/fleet/Tempo-Traveller.jpg",
  //   title: "Tempo Traveller",
  //   category: "Group Travel",
  // },
  // {
  //   id: 10,
  //   image: "/images/fleet/Toyota-Rumion.jpg",
  //   title: "Toyota Rumion",
  //   category: "Family Travel",
  // },
  // {
  //   id: 11,
  //   image: "/images/fleet/Urbania-Bus.jpg",
  //   title: "Force Urbania",
  //   category: "Luxury Group Travel",
  // },
  {
    id: 1,
    image: "/images/gallery/1.jpeg",
  },
  {
    id: 2,
    image: "/images/gallery/2.jpeg",
  },
  {
    id: 3,
    image: "/images/gallery/3.jpeg",
  },
  {
    id: 4,
    image: "/images/gallery/4.jpeg",
  },
  {
    id: 5,
    image: "/images/gallery/5.jpeg",
  },
  {
    id: 6,
    image: "/images/gallery/6.jpeg",
  },
  {
    id: 7,
    image: "/images/gallery/7.jpeg",
  },
  {
    id: 8,
    image: "/images/gallery/8.jpeg",
  },
    {
    id: 13,
    image: "/images/gallery/21.jpeg",
  },
  {
    id: 9,
    image: "/images/gallery/9.jpeg",
  },
  {
    id: 10,
    image: "/images/gallery/10.jpeg",
  },
  {
    id: 11,
    image: "/images/gallery/11.jpeg",
  },
  {
    id: 12,
    image: "/images/gallery/12.jpeg",
  },
  {
    id: 13,
    image: "/images/gallery/13.jpeg",
  },
   {
    id: 13,
    image: "/images/gallery/20.jpeg",
  },
  {
    id: 14,
    image: "/images/gallery/14.jpeg",
  },
  {
    id: 15,
    image: "/images/gallery/15.jpeg",
  },
  {
    id: 16,
    image: "/images/gallery/16.jpeg",
  },
  {
    id: 17,
    image: "/images/gallery/17.jpeg",
  },
  {
    id: 18,
    image: "/images/gallery/18.jpeg",
  },
 {
    id: 18,
    image: "/images/gallery/22.jpeg",
  },
];


export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const touchStart = useRef(null);
  const touchEnd = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const modalRef = useRef(null);

  const isOpen = activeIndex !== null;

  /* OPEN GALLERY */

  const openGallery = (index) => {
    previousFocusRef.current = document.activeElement;
    setActiveIndex(index);
  };

  /* CLOSE GALLERY */

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
  }, []);

  /* NEXT IMAGE */

  const nextImage = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + 1) % galleryImages.length
    );
  }, []);

  /* PREVIOUS IMAGE */

  const prevImage = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryImages.length) %
          galleryImages.length
    );
  }, []);

  /* KEYBOARD NAVIGATION */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeGallery();
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextImage();
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevImage();
      }

      /* KEEP KEYBOARD FOCUS INSIDE LIGHTBOX */

      if (e.key === "Tab") {
        const elements =
          modalRef.current?.querySelectorAll(
            "button:not([disabled]), a[href], [tabindex='0']"
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          e.shiftKey &&
          document.activeElement === first
        ) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeGallery, nextImage, prevImage]);

  /* MOBILE TOUCH SWIPE */

  const handleTouchStart = (e) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStart.current === null ||
      touchEnd.current === null
    ) {
      return;
    }

    const distance =
      touchStart.current - touchEnd.current;

    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      prevImage();
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  return (
 <>
  <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>PHOTO GALLERY</h3>
          </div>
        </div>
      </section>
      
    <section className="pts-gallery-section">

      <div className="pts-gallery-container">

        {/* SECTION HEADING */}

        <div className="pts-gallery-heading">

          <span className="pts-gallery-subtitle">
            OUR PHOTO GALLERY
          </span>

          <h2>
            Explore Our Fleet &
            <span> Travel Experiences</span>
          </h2>

          <p>
            Discover Pune Taxi Services through our
            gallery of vehicles, comfortable journeys,
            airport transfers, outstation trips,
            and memorable travel experiences.
          </p>

          <div className="pts-gallery-heading-line">
            <span />
            <span />
            <span />
          </div>

        </div>

        {/* GALLERY IMAGE GRID */}

        <div className="pts-gallery-grid">

          {galleryImages.map((item, index) => (

            <article
              className="pts-gallery-card"
              key={item.id}
            >

              <button
                type="button"
                className="pts-gallery-image-button"
                onClick={() => openGallery(index)}
                aria-label={`View ${item.title}`}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="pts-gallery-overlay">

                  <span className="pts-gallery-category">
                    {item.category}
                  </span>

                  <div className="pts-gallery-zoom">

                    <i
                      className="fas fa-expand"
                      aria-hidden="true"
                    />

                  </div>

                  <div className="pts-gallery-image-content">

                    <h3>{item.title}</h3>

                    <span>
                      View Image

                      <i
                        className="fas fa-arrow-right"
                        aria-hidden="true"
                      />

                    </span>

                  </div>

                </div>

              </button>

            </article>

          ))}

        </div>

        {/* BOTTOM CONTACT SECTION */}

        <div className="pts-gallery-bottom">

          <div>

            <span>YOUR JOURNEY, OUR PRIORITY</span>

            <h3>
              Ready for Your Next Journey?
            </h3>

            <p>
              Book your preferred vehicle with
              Pune Taxi Services.
            </p>

          </div>

          <a
            href="tel:+919552525757"
            className="pts-gallery-contact-btn"
          >

            <i
              className="fas fa-phone-alt"
              aria-hidden="true"
            />

            +91 9552525757

          </a>

        </div>

      </div>

      {/* FULL SCREEN GALLERY LIGHTBOX */}

      {isOpen && (

        <div
          className="pts-gallery-lightbox"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label="Pune Taxi Services photo gallery"
          ref={modalRef}
        >

          {/* LIGHTBOX TOP BAR */}

          <div
            className="pts-gallery-lightbox-header"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="pts-gallery-lightbox-brand">

              <img
                src="/images/logo.jpg"
                alt="Pune Taxi Services"
              />

              <div>

                <strong>Pune Taxi Services</strong>

                <span>Photo Gallery</span>

              </div>

            </div>

            <div
              className="pts-gallery-counter"
              aria-live="polite"
            >

              {activeIndex + 1} / {galleryImages.length}

            </div>

            <button
              type="button"
              className="pts-gallery-close"
              onClick={closeGallery}
              ref={closeButtonRef}
              aria-label="Close gallery"
            >

              <i
                className="fas fa-times"
                aria-hidden="true"
              />

            </button>

          </div>

          {/* MAIN IMAGE SLIDER */}

          <div
            className="pts-gallery-slider"
            onClick={(e) => e.stopPropagation()}
          >

            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              className="pts-gallery-arrow pts-gallery-prev"
              onClick={prevImage}
              aria-label="Previous image"
            >

              <i
                className="fas fa-chevron-left"
                aria-hidden="true"
              />

            </button>

            {/* ACTIVE IMAGE */}

            <div
              className="pts-gallery-slide"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >

              <img
                key={galleryImages[activeIndex].id}
                src={galleryImages[activeIndex].image}
                alt={galleryImages[activeIndex].title}
                className="pts-gallery-active-image"
                draggable={false}
              />

            </div>

            {/* NEXT BUTTON */}

            <button
              type="button"
              className="pts-gallery-arrow pts-gallery-next"
              onClick={nextImage}
              aria-label="Next image"
            >

              <i
                className="fas fa-chevron-right"
                aria-hidden="true"
              />

            </button>

          </div>

          {/* IMAGE CAPTION */}

          <div
            className="pts-gallery-lightbox-caption"
            onClick={(e) => e.stopPropagation()}
            aria-live="polite"
          >

            <h3>
              {galleryImages[activeIndex].title}
            </h3>

            <p>
              {galleryImages[activeIndex].category}
            </p>

          </div>

          {/* THUMBNAIL SLIDER */}

          <div
            className="pts-gallery-thumbnails"
            onClick={(e) => e.stopPropagation()}
          >

            {galleryImages.map((item, index) => (

              <button
                type="button"
                key={item.id}
                className={`pts-gallery-thumbnail ${
                  activeIndex === index
                    ? "active"
                    : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.title}`}
                aria-current={
                  activeIndex === index
                    ? "true"
                    : undefined
                }
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

              </button>

            ))}

          </div>

          <p className="pts-gallery-slider-hint">

            Swipe or use arrow keys to explore images

          </p>

        </div>

      )}

    </section>
 
 </>
  );
}
