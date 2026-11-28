
import React from "react";
import "./TermsConditions.css";

const terms = [
  {
    title: "Acceptance of Terms & Conditions",
    content:
      "By booking or using transportation services from Pune Taxi Services, customers agree to the applicable booking terms and service guidelines. These conditions apply to local taxi services, airport transfers, outstation cab bookings, one-way trips, round trips, corporate transportation, and other travel arrangements, subject to applicable law."
  },
  {
    title: "Cab Reservation and Booking Confirmation",
    content:
      "Customers must provide accurate passenger details, contact number, pickup location, destination, travel date, pickup time, and preferred vehicle category. Submitting an online enquiry does not guarantee a confirmed reservation. Bookings are confirmed only after acceptance by Pune Taxi Services and completion of the applicable booking requirements."
  },
  {
    title: "Vehicle Availability and Allocation",
    content:
      "Vehicle allocation depends on availability, passenger requirements, travel schedules, and operational conditions. Pune Taxi Services may arrange an equivalent vehicle category if the requested vehicle is unavailable. Any significant changes to the confirmed vehicle category or fare will be communicated before proceeding."
  },
  {
    title: "Taxi Rental Charges and Fare Details",
    content:
      "Cab rental charges depend on the selected vehicle, travel destination, journey distance, rental duration, and package requirements. Toll charges, parking fees, interstate permits, driver allowances, additional kilometres, and waiting charges may be applicable separately unless included in the confirmed quotation."
  },
  {
    title: "Advance Payment and Balance Payment",
    content:
      "An advance payment may be required to confirm certain cab reservations. The applicable advance amount, remaining balance, payment methods, and payment deadlines will be communicated during booking. Customers should make payments only through official payment instructions provided by Pune Taxi Services and retain their payment confirmation."
  },
  {
    title: "Booking Cancellation and Rescheduling",
    content:
      "Customers who wish to cancel or reschedule their cab booking should inform Pune Taxi Services as early as possible. Cancellation charges and rescheduling conditions depend on the agreed booking policy, travel date, and reservation type. Changes to the destination, vehicle, or travel schedule may require a revised quotation."
  },
  {
    title: "Refund Policy and Payment Adjustments",
    content:
      "Refunds, where applicable, will be processed according to the agreed booking conditions and applicable law. The eligible refund amount, cancellation deductions, and processing arrangements will be communicated to the customer. Processing times may vary depending on the payment method and financial service provider."
  },
  {
    title: "Pickup Schedule and Waiting Charges",
    content:
      "Passengers are requested to be available at the confirmed pickup location at the scheduled time. Any expected delay should be communicated to our team or assigned driver. Additional waiting charges may apply after the agreed complimentary waiting period, if applicable."
  },
  {
    title: "Pune Local Taxi and Airport Transfers",
    content:
      "Local taxi rental packages may include specified travel hours and kilometre limits. Additional usage may attract extra charges. Customers booking Pune Airport or Mumbai Airport transfers should provide accurate flight details, terminal information, and pickup schedules. Airport parking and entry charges may apply according to the confirmed quotation."
  },
  {
    title: "Outstation Cab and Round-Trip Guidelines",
    content:
      "Outstation taxi bookings may include minimum daily kilometre requirements, driver allowances, overnight charges, toll fees, parking charges, and interstate permits. Customers should confirm the applicable travel package, included kilometres, and additional expenses before starting their journey with Pune Taxi Services."
  },
  {
    title: "One-Way Taxi Booking Conditions",
    content:
      "One-way taxi fares are calculated according to the confirmed pickup location, destination, vehicle category, and travel schedule. Additional stops, route changes, waiting time, or destination modifications may result in revised charges. Customers should confirm any changes with Pune Taxi Services before proceeding."
  },
  {
    title: "Passenger Responsibilities and Vehicle Care",
    content:
      "Passengers are expected to maintain cleanliness, respect the driver, and follow applicable safety guidelines. Unlawful activities, carrying prohibited materials, intentional vehicle damage, and smoking where prohibited are not permitted. Customers may be responsible for damage caused by their misuse or negligence, subject to applicable law."
  },
  {
    title: "Luggage and Passenger Seating Capacity",
    content:
      "Passenger numbers and luggage must remain within the permitted capacity of the selected vehicle. Customers carrying oversized luggage or special equipment should inform our team before booking. Passengers should check their personal belongings before leaving the vehicle and promptly report any lost items."
  },
  {
    title: "Route Changes and Unexpected Travel Delays",
    content:
      "Additional pickup points, sightseeing stops, route deviations, or extended travel duration may result in additional charges. Travel times may vary due to traffic, weather, road conditions, vehicle breakdowns, or government restrictions. Pune Taxi Services will make reasonable efforts to communicate significant disruptions and assist with practical alternatives."
  },
  {
    title: "Passenger Safety and Driver Guidelines",
    content:
      "Passenger safety is an important part of our transportation service. Drivers and passengers must follow applicable traffic regulations and road-safety requirements. Passengers must not request overspeeding, overloading, or unsafe driving. Drivers may refuse instructions that violate safety requirements or applicable law."
  },
  {
    title: "Customer Support and Policy Updates",
    content:
      "Customers may contact Pune Taxi Services regarding booking assistance, fare enquiries, payment concerns, complaints, or travel feedback. These Terms & Conditions may be updated to reflect operational changes, service improvements, or legal requirements. Confirmed reservations remain subject to the agreed booking conditions and applicable law."
  }
];

const contact = {
  name: "Pune Taxi Services",
  phone: "+91 9552525757",
  phoneUrl: "tel:+919552525757",
  whatsapp: "919552525757",
  email: "booking@punetaxiservices.com",
  website: "https://www.punetaxiservices.com/",
  websiteName: "www.punetaxiservices.com",
  address:
    "Anurag Complex, Pune Solapur Road, Gulmohar Park Kamte Vasti, Loni Kalbhor Toll Naka, Haveli, Pune - 412307, Maharashtra, India."
};

export default function TermsConditions() {
  const whatsappMessage = encodeURIComponent(
    "Hello Pune Taxi Services, I have a question regarding your cab booking Terms & Conditions. Please assist me. Thank you!"
  );

  return (
    <div className="pct-page">

      {/* HERO SECTION */}
      <section className="pct-hero">
        <div className="pct-container pct-hero-grid">

          <div className="pct-hero-content">

            <span className="pct-eyebrow">
              PUNE TAXI SERVICES / TRAVEL POLICIES
            </span>

            <h1>
              Terms <span>& Conditions</span>
            </h1>

            <p>
              Understand our taxi booking guidelines,
              travel arrangements, payment conditions,
              cancellation policies, and passenger
              responsibilities before beginning your journey.
            </p>

            <div className="pct-hero-tags">
              <span>Transparent Booking</span>
              <span>Travel Guidelines</span>
              <span>Customer Assistance</span>
            </div>

          </div>

          <div className="pct-hero-brand">

            <img
              src="/images/logo.jpg"
              alt="Pune Taxi Services Logo"
              width="250"
              height="150"
            />

            <div className="pct-brand-divider" />

            <strong>
              Reliable Rides. Clear Guidelines.
            </strong>

            <p>
              Important travel information for local taxi,
              airport transfers, and outstation cab bookings.
            </p>

          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="pct-main">
        <div className="pct-container">

          {/* INTRODUCTION */}
          <div className="pct-intro">

            <div
              className="pct-intro-symbol"
              aria-hidden="true"
            >
              ✓
            </div>

            <div>

              <span>BEFORE YOU BOOK</span>

              <h2>Welcome to Pune Taxi Services</h2>

              <p>
                Pune Taxi Services aims to provide convenient,
                comfortable, and transparent transportation
                arrangements for local and outstation journeys.
                Please review our Terms & Conditions before
                confirming your taxi reservation. Customers
                are encouraged to understand the applicable
                fares, package inclusions, cancellation
                conditions, and travel requirements before
                making a booking.
              </p>

            </div>

          </div>

          {/* CONTENT LAYOUT */}
          <div className="pct-layout">

            <div className="pct-content">

              {/* SECTION HEADING */}
              <div className="pct-section-heading">

                <span>OUR BOOKING & TRAVEL POLICIES</span>

                <h2>
                  Taxi Booking Terms & Service Guidelines
                </h2>

                <p>
                  Review the following conditions to understand
                  our booking process and your responsibilities
                  while travelling with Pune Taxi Services.
                </p>

              </div>

              {/* TERMS LIST */}
              <div className="pct-terms-list">

                {terms.map((term, index) => (
                  <article
                    className="pct-term-card"
                    id={`pune-taxi-term-${index + 1}`}
                    key={term.title}
                  >

                    <div className="pct-term-top">

                      <span
                        className="pct-term-icon"
                        aria-hidden="true"
                      >
                        ✓
                      </span>

                      <span className="pct-term-label">
                        SERVICE GUIDELINE
                      </span>

                    </div>

                    <h3>{term.title}</h3>

                    <p>{term.content}</p>

                  </article>
                ))}

              </div>

              {/* IMPORTANT NOTICE */}
              <div className="pct-notice">

                <span
                  className="pct-notice-icon"
                  aria-hidden="true"
                >
                  !
                </span>

                <div>

                  <h3>Important Booking Information</h3>

                  <p>
                    Before confirming your taxi reservation,
                    please verify the final fare, included
                    kilometres, driver allowances, cancellation
                    conditions, toll charges, parking fees,
                    permits, and other applicable expenses.
                    Nothing in these terms excludes customer
                    rights protected by applicable law.
                  </p>

                </div>

              </div>

            </div>

            {/* SIDEBAR */}
            <aside className="pct-sidebar">

              {/* QUICK NAVIGATION */}
              <div className="pct-navigation">

                <span className="pct-sidebar-eyebrow">
                  QUICK ACCESS
                </span>

                <h3>Explore Our Policies</h3>

                <nav aria-label="Terms and Conditions sections">

                  {terms.map((term, index) => (
                    <a
                      href={`#pune-taxi-term-${index + 1}`}
                      key={term.title}
                    >

                      <span
                        className="pct-nav-dot"
                        aria-hidden="true"
                      />

                      {term.title}

                    </a>
                  ))}

                </nav>

              </div>

              {/* CONTACT CARD */}
              <div className="pct-contact-card">

                <span className="pct-sidebar-eyebrow">
                  PUNE TAXI SERVICES SUPPORT
                </span>

                <h3>Need Help With a Booking?</h3>

                <p>
                  Contact our team for taxi reservations,
                  fare enquiries, travel quotations,
                  and booking-related assistance.
                </p>

                {/* PHONE */}
                <div className="pct-contact-item">

                  <span>CALL US</span>

                  <a href={contact.phoneUrl}>
                    {contact.phone}
                  </a>

                </div>

                {/* EMAIL */}
                <div className="pct-contact-item">

                  <span>EMAIL US</span>

                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>

                </div>

                {/* WEBSITE */}
                <div className="pct-contact-item">

                  <span>OUR WEBSITE</span>

                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.websiteName}
                  </a>

                </div>

                {/* ADDRESS */}
                <div className="pct-contact-item">

                  <span>OFFICE ADDRESS</span>

                  <address>

                    <strong>{contact.name}</strong>

                    {contact.address}

                  </address>

                </div>

                {/* WHATSAPP BUTTON */}
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pct-contact-btn"
                >
                  WhatsApp Enquiry ↗
                </a>

              </div>

            </aside>

          </div>

        </div>
      </main>

      {/* FOOTER CTA */}
      <section className="pct-footer">

        <div className="pct-container pct-footer-inner">

          <div>

            <span>PUNE TAXI SERVICES</span>

            <h2>Plan Your Journey With Confidence</h2>

            <p>
              Comfortable rides, transparent booking policies,
              and convenient customer assistance for all
              your travel requirements.
            </p>

          </div>

          <a href={contact.phoneUrl}>
            Call {contact.phone} ↗
          </a>

        </div>

      </section>

    </div>
  );
}
