
import React from "react";

const BlogTwo = () => {
  const blogs = [
    {
      id: 1,
      image: "/images/keyword/7.jpg",
      userImage: "/blog-two-user-1-1.jpg",
      author: "Pune Taxi Service",
      category: "Outstation Taxi",
      date: "15",
      month: "Nov",
      title: "Pune to Mahabaleshwar Sedan Cab",
      description:
        "Planning a memorable trip to Mahabaleshwar? Book a comfortable sedan cab from Pune and enjoy a relaxing journey through beautiful mountain roads. Perfect for family holidays, weekend getaways, and sightseeing trips.",
      url: "/pune-to-mahabaleshwar-sedan-cab",
    },
    {
      id: 2,
      image: "/images/keyword/9.jpg",
      userImage: "blog-two-user-1-2.jpg",
      author: "Pune Taxi Service",
      category: "Pilgrimage Travel",
      date: "18",
      month: "Nov",
      title: "Pune to Shirdi Sedan Cabs",
      description:
        "Planning a spiritual visit to Shirdi? Travel from Pune in a comfortable sedan with convenient pickup and drop services. Enjoy a peaceful journey with professional drivers and a comfortable ride for your family.",
      url: "/pune-to-shirdi-sedan-cabs",
    },
    {
      id: 3,
      image: "/images/keyword/22.jpg",
      userImage: "blog-two-user-1-3.jpg",
      author: "Pune Taxi Service",
      category: "Premium Car Rental",
      date: "22",
      month: "Nov",
      title: "Innova Crysta On Rent in Pune",
      description:
        "Looking for a spacious and premium car in Pune? Hire an Innova Crysta for family vacations, corporate travel, airport transfers, and outstation journeys. Experience comfortable seating and convenient travel for every occasion.",
      url: "/innova-crysta-on-rent-in-pune",
    },
  ];

  return (
    <section className="blog-two pune-blog">
      <div className="container">

        {/* Section Heading */}
        <div className="section-title text-center sec-title-animation animation-style2">

          <div className="section-title__tagline-box justify-content-center">
            <span className="section-title__tagline">
              <span className="pune-blog-dot"></span>
              Travel Insights & Updates
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            Discover Travel Ideas & <br />
            Taxi Services in Pune
          </h2>

          <p className="pune-blog-subtitle">
            Explore our latest travel guides, outstation taxi information,
            and vehicle rental tips to make every journey comfortable.
          </p>

        </div>

        {/* Blog Cards */}
        <div className="row align-items-stretch">

          {blogs.map((blog) => (
            <div
              className="col-xl-4 col-lg-4 col-md-6 col-12 mb-4 d-flex"
              key={blog.id}
            >
              <div className="blog-two__single pune-blog-card">

                {/* Image */}
                <div className="pune-blog-image">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                  />

                  <div className="pune-blog-image-overlay"></div>

                  {/* Category */}
                  <div className="pune-blog-category">
                    {blog.category}
                  </div>

                  {/* Date */}
                  {/* <div className="pune-blog-date">
                    <strong>{blog.date}</strong>
                    <span>{blog.month}</span>
                  </div> */}

                </div>

                {/* Content */}
                <div className="pune-blog-content">

                  {/* Author */}
                  <div className="pune-blog-author">

                    <div className="pune-blog-author-img">
                      <img
                        src={`/images/blog/${blog.userImage}`}
                        alt={blog.author}
                        loading="lazy"
                      />
                    </div>

                    <div>
                      <h5>{blog.author}</h5>
                      <span>Taxi & Travel Experts</span>
                    </div>

                    <div className="pune-blog-author-icon">
                      <i className="fas fa-check-circle"></i>
                    </div>

                  </div>

                  {/* Title */}
                  <h3 className="pune-blog-title">
                    {blog.title}
                  </h3>

                  {/* Decorative Line */}
                  <div className="pune-blog-line">
                    <span></span>
                  </div>

                  {/* Description */}
                  <p className="pune-blog-description">
                    {blog.description}
                  </p>

                  {/* Read More */}
                  <div className="pune-blog-footer">

                    <a
                      href={blog.url}
                      className="pune-blog-readmore"
                    >
                      Read More
                      <span className="fas fa-arrow-right"></span>
                    </a>

                    <div className="pune-blog-footer-icon">
                      <i className="fas fa-car"></i>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>

      
      </div>
    </section>
  );
};

export default BlogTwo;
