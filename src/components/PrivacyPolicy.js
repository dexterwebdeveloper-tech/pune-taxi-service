
import React from "react";
import "./PrivacyPolicy.css";

const policies = [
  {
    title: "Our Commitment to Your Privacy",
    content:
      "Pune Taxi Services respects the privacy of customers who enquire about, book, or use our taxi and transportation services. This Privacy Policy explains how personal information may be collected, used, stored, and shared when customers visit our website, communicate with our team, or arrange local taxi services, airport transfers, and outstation journeys."
  },
  {
    title: "Personal Information We Collect",
    content:
      "When requesting a travel quotation or confirming a taxi booking, customers may provide their name, mobile number, email address, pickup location, destination, travel date, pickup time, preferred vehicle category, passenger count, and special travel requirements. We collect information reasonably necessary to respond to enquiries and organize transportation arrangements."
  },
  {
    title: "Website and Device Information",
    content:
      "Our website may receive technical information such as IP address, browser type, device information, operating system, pages visited, and general website usage activity through hosting services, security systems, or analytics tools where enabled. This information may help maintain website functionality, improve performance, and identify technical issues."
  },
  {
    title: "How We Use Your Information",
    content:
      "Pune Taxi Services may use customer information to provide taxi quotations, confirm reservations, arrange vehicles and drivers, coordinate pickup and drop-off services, communicate travel updates, respond to customer enquiries, manage booking records, process payments, and meet applicable legal or accounting requirements."
  },
  {
    title: "Driver and Transportation Coordination",
    content:
      "To complete confirmed taxi bookings, relevant travel information may be shared with assigned drivers or authorized transportation partners. This information may include passenger contact details, pickup address, destination, scheduled travel time, and specific journey instructions necessary to provide the requested transportation service."
  },
  {
    title: "WhatsApp, Telephone and Email Communication",
    content:
      "When customers contact Pune Taxi Services through WhatsApp, telephone, email, or website enquiry forms, the information provided may be used to respond to enquiries, share travel quotations, confirm reservations, provide booking updates, or resolve service-related concerns. Third-party communication platforms are also subject to their respective privacy policies."
  },
  {
    title: "Payments and Transaction Information",
    content:
      "Booking payment details, transaction references, receipts, billing information, and refund records may be maintained for payment verification, accounting, customer support, refund processing, and dispute resolution. External payment providers, where used, may have their own privacy and security practices. Customers should verify official payment instructions before transferring funds."
  },
  {
    title: "Sharing Information with Service Providers",
    content:
      "Customer information necessary to provide transportation services may be shared with assigned drivers, authorized travel partners, payment providers, website hosting services, and other relevant operational service providers. Information may also be disclosed when required by applicable law or a valid legal process. Pune Taxi Services does not treat customer personal information as a product for sale."
  },
  {
    title: "Cookies and Website Preferences",
    content:
      "Our website may use cookies or similar technologies to support website functionality, remember user preferences, measure website performance, and maintain security where such tools are implemented. Customers can manage cookie preferences through their browser settings. Consent for optional tracking technologies will be requested where legally required."
  },
  {
    title: "Customer Information and Data Security",
    content:
      "Pune Taxi Services aims to maintain reasonable administrative, organizational, and technical safeguards appropriate to the personal information handled. Access to customer information should be limited to authorized individuals who require it for legitimate business purposes. However, no internet-based communication or electronic storage system can be guaranteed to be completely risk-free."
  },
  {
    title: "Retention of Customer Information",
    content:
      "Personal information and taxi booking records should be retained only for the period reasonably necessary to manage transportation services, customer assistance, financial records, legal obligations, and dispute resolution. Information that is no longer required should be deleted or de-identified in accordance with applicable requirements."
  },
  {
    title: "Customer Privacy Rights and Choices",
    content:
      "Subject to applicable law, customers may request access to information about their personal data, correction of inaccurate information, withdrawal of consent where relevant, or deletion of eligible personal information. Certain booking and transaction records may need to be retained for legitimate legal, financial, or operational purposes."
  },
  {
    title: "Travel Bookings Involving Children",
    content:
      "Taxi bookings and travel arrangements involving children should be made or authorized by a parent, legal guardian, or another legally responsible adult. Personal information relating to children should be limited to what is necessary for the transportation arrangement and handled in accordance with applicable legal requirements."
  },
  {
    title: "Promotional Messages and Travel Offers",
    content:
      "Where permitted, Pune Taxi Services may use customer contact information to communicate travel offers, service announcements, seasonal packages, and promotional updates. Customers may opt out of optional marketing communications through the available unsubscribe methods or by contacting our team directly."
  },
  {
    title: "Third-Party Websites and External Services",
    content:
      "Our website may contain links to external websites, maps, messaging platforms, payment services, or other third-party resources for customer convenience. These external services may collect and process information independently under their own privacy policies. Customers are encouraged to review the privacy practices of any third-party services they choose to use."
  },
  {
    title: "Changes to Our Privacy Policy",
    content:
      "Pune Taxi Services may update this Privacy Policy to reflect changes in website functionality, transportation services, booking procedures, business operations, or applicable legal requirements. The latest version will be published on our website, and significant changes may be communicated through appropriate channels."
  },
  {
    title: "Contacting Pune Taxi Services",
    content:
      "Customers who have questions about personal information, booking records, data corrections, consent withdrawal, or privacy-related concerns may contact Pune Taxi Services using the official mobile number, email address, website, or office address provided on this page. Please include sufficient information to help our team understand and respond to your request."
  }
];

const contact = {
  name: "Pune Taxi Services",
  phone: "+91 9552525757",
  phoneLink: "tel:+919552525757",
  whatsapp: "919552525757",
  email: "booking@punetaxiservices.com",
  website: "https://www.punetaxiservices.com/",
  websiteName: "www.punetaxiservices.com",
  address:
    "Anurag Complex, Pune Solapur Road, Gulmohar Park Kamte Vasti, Loni Kalbhor Toll Naka, Haveli, Pune - 412307, Maharashtra, India."
};

export default function PrivacyPolicy() {
  const privacySubject = encodeURIComponent(
    "Privacy Policy Enquiry - Pune Taxi Services"
  );

  return (
    <div className="pc-privacy-page">

      {/* HERO SECTION */}
      <header className="pc-privacy-hero">
        <div className="pc-privacy-container">
          <div className="pc-privacy-hero-grid">

            <div className="pc-privacy-hero-content">

              <span className="pc-privacy-eyebrow">
                PUNE TAXI SERVICES · CUSTOMER PRIVACY
              </span>

              <h1>
                Your Journey. <span>Your Privacy.</span>
              </h1>

              <p>
                Understand how Pune Taxi Services handles
                customer information, taxi booking details,
                travel enquiries, and personal data while
                arranging your transportation services.
              </p>

              <div className="pc-privacy-hero-features">
                <span>Responsible Data Handling</span>
                <span>Booking Transparency</span>
                <span>Customer Privacy Choices</span>
              </div>

            </div>

            {/* HERO BRAND PANEL */}
            <div className="pc-privacy-hero-panel">

              <div className="pc-privacy-hero-logo">
                <img
                  src="/images/logo.jpg"
                  alt="Pune Taxi Services Logo"
                  width="250"
                  height="150"
                />
              </div>

              <div className="pc-privacy-panel-divider" />

              <span>PRIVACY POLICY</span>

              <strong>
                Your Information. Our Responsibility.
              </strong>

              <p>
                Local Taxi · Airport Transfer · Outstation Travel
              </p>

            </div>

          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="pc-privacy-main">
        <div className="pc-privacy-container">

          {/* INTRODUCTION */}
          <div className="pc-privacy-intro">

            <div
              className="pc-privacy-intro-mark"
              aria-hidden="true"
            >
              ✓
            </div>

            <div>

              <span>WELCOME TO PUNE TAXI SERVICES</span>

              <h2>
                Your Privacy Matters to Us
              </h2>

              <p>
                When you book a taxi with Pune Taxi Services,
                certain personal and travel information is
                required to organize your journey. Our Privacy
                Policy explains what information may be collected,
                how it may be used, when it may be shared, and
                how customers can contact us regarding their
                personal information and privacy choices.
              </p>

            </div>

          </div>

          {/* CONTENT LAYOUT */}
          <div className="pc-privacy-layout">

            {/* POLICY CONTENT */}
            <div className="pc-privacy-content">

              <div className="pc-privacy-section-heading">

                <span>INFORMATION & DATA PRACTICES</span>

                <h2>Our Privacy Policy</h2>

                <p>
                  Review the following privacy guidelines to
                  understand our customer information practices,
                  booking communications, data protection,
                  and privacy-related assistance.
                </p>

              </div>

              {/* POLICY LIST */}
              <div className="pc-privacy-policy-list">

                {policies.map((policy, index) => (
                  <article
                    className="pc-privacy-policy-card"
                    key={policy.title}
                    id={`pc-privacy-${index + 1}`}
                  >

                    <div className="pc-privacy-policy-top">

                      <span
                        className="pc-privacy-policy-dot"
                        aria-hidden="true"
                      >
                        ✓
                      </span>

                      <span className="pc-privacy-policy-category">
                        PRIVACY GUIDELINE
                      </span>

                    </div>

                    <h3>{policy.title}</h3>

                    <p>{policy.content}</p>

                  </article>
                ))}

              </div>

              {/* IMPORTANT PRIVACY NOTICE */}
              <div className="pc-privacy-notice">

                <div
                  className="pc-privacy-notice-icon"
                  aria-hidden="true"
                >
                  i
                </div>

                <div>

                  <h3>Important Information About Consent</h3>

                  <p>
                    Using our website or submitting a travel
                    enquiry does not replace any consent
                    required by applicable law. Where specific
                    consent is legally required, it should be
                    obtained separately. Customers retain the
                    privacy rights available to them under
                    applicable laws and regulations.
                  </p>

                </div>

              </div>

            </div>

            {/* SIDEBAR */}
            <aside className="pc-privacy-sidebar">

              {/* QUICK NAVIGATION */}
              <div className="pc-privacy-menu">

                <span className="pc-privacy-sidebar-label">
                  QUICK NAVIGATION
                </span>

                <h3>Explore Privacy Sections</h3>

                <nav aria-label="Privacy policy navigation">

                  {policies.map((policy, index) => (
                    <a
                      href={`#pc-privacy-${index + 1}`}
                      key={policy.title}
                    >

                      <span
                        className="pc-privacy-menu-dot"
                        aria-hidden="true"
                      />

                      {policy.title}

                    </a>
                  ))}

                </nav>

              </div>

              {/* CONTACT CARD */}
              <div className="pc-privacy-contact-card">

                <span className="pc-privacy-sidebar-label">
                  CUSTOMER ASSISTANCE
                </span>

                <h3>Contact Pune Taxi Services</h3>

                <p>
                  Have questions about your personal information,
                  taxi booking records, or privacy preferences?
                  Contact our team for assistance.
                </p>

                {/* MOBILE NUMBER */}
                <div className="pc-privacy-contact-item">

                  <span>MOBILE NUMBER</span>

                  <a href={contact.phoneLink}>
                    {contact.phone}
                  </a>

                </div>

                {/* EMAIL ADDRESS */}
                <div className="pc-privacy-contact-item">

                  <span>EMAIL ADDRESS</span>

                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>

                </div>

                {/* WEBSITE */}
                <div className="pc-privacy-contact-item">

                  <span>OUR WEBSITE</span>

                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.websiteName}
                  </a>

                </div>

                {/* OFFICE ADDRESS */}
                <div className="pc-privacy-contact-item">

                  <span>OFFICE ADDRESS</span>

                  <address>

                    <strong>{contact.name}</strong>

                    {contact.address}

                  </address>

                </div>

                {/* EMAIL ENQUIRY BUTTON */}
                <a
                  className="pc-privacy-contact-button"
                  href={`mailto:${contact.email}?subject=${privacySubject}`}
                >
                  Send Privacy Enquiry ↗
                </a>

              </div>

            </aside>

          </div>
        </div>
      </main>

      {/* FOOTER CTA */}
      <section className="pc-privacy-footer">
        <div className="pc-privacy-container">

          <div className="pc-privacy-footer-inner">

            <div>

              <span>PUNE TAXI SERVICES</span>

              <h2>
                Travel With Confidence.
              </h2>

              <p>
                Convenient taxi bookings, responsible information
                handling, and customer assistance for every journey.
              </p>

            </div>

            <a href={contact.phoneLink}>
              Call {contact.phone} ↗
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}
