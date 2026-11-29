




// import React from "react";
// import { Link } from "react-router-dom";
// import "./Footer.css";

// const CONTACT = {
//   name: "Pune Taxi Services",
//   phone: "+91 9552525757",
//   phoneLink: "tel:+919552525757",
//   whatsapp: "919552525757",
//   email: "booking@punetaxiservices.com",
//   website: "https://www.punetaxiservices.com/",
// };

// const footerMenus = [
//   {
//     title: "Our Services",
//     links: [
//        {
//     name: "Sedan Cab Service Pune",
//     path: "/sedan-cab-service-pune",
//   },
//   {
//     name: "Hyundai Xcent Cabs in Pune",
//     path: "/hyundai-xcent-cabs-in-pune",
//   },
//   {
//     name: "Swift Dzire on Rent in Pune",
//     path: "/swift-dzire-on-rent-in-pune",
//   },
//   {
//     name: "Aura Cab Service in Pune",
//     path: "/hyundai-aura-cab-service-in-pune",
//   },
//   {
//     name: "Pune Darshan Sedan Cab Booking",
//     path: "/pune-darshan-sedan-cab-booking",
//   },
//   {
//     name: "Pune to Ayodhya Tour Package",
//     path: "/pune-to-ayodhya-tour-package",
//   },
//   {
//     name: "Pune to Mahabaleshwar Sedan Cab",
//     path: "/pune-to-mahabaleshwar-sedan-cab",
//   },
//   {
//     name: "Pune Airport Cab Sedan Service",
//     path: "/pune-airport-cab-sedan-service",
//   },
//   {
//     name: "Pune to Shirdi Sedan Cabs",
//     path: "/pune-to-shirdi-sedan-cabs",
//   },
//   {
//     name: "Sedan Cab Booking Pune",
//     path: "/sedan-cab-booking-pune",
//   },
//   {
//     name: "Pune Hyundai Aura Cab",
//     path: "/pune-hyundai-aura-cab",
//   },
//   {
//     name: "Pune to Lonavala Sedan Cabs",
//     path: "/pune-to-lonavala-sedan-cabs",
//   },
//   {
//     name: "Online Sedan Cab Booking Pune",
//     path: "/online-sedan-cab-booking-pune",
//   },
//   {
//     name: "Pune to Vidarbha Cab Service",
//     path: "/pune-to-vidarbha-cab-service",
//   },
//   {
//     name: "Pune to Hyderabad Cab",
//     path: "/pune-to-hyderabad-cab",
//   },
//   {
//     name: "Pune to Ujjain Cab",
//     path: "/pune-to-ujjain-cab",
//   },
//   {
//     name: "Corporate Cab Service Pune",
//     path: "/corporate-cab-service-pune",
//   },
//   {
//     name: "Pune Railway Station Cab Service",
//     path: "/pune-railway-station-cab-service",
//   },
//   {
//     name: "Cheap Cabs in Pune",
//     path: "/cheap-cabs-in-pune",
//   },
//   {
//     name: "Online Cab Booking Pune",
//     path: "/online-cab-booking-pune",
//   },
//   {
//     name: "Cabs in Pune",
//     path: "/cabs-in-pune",
//   },
//   {
//     name: "Innova Crysta On Rent in Pune",
//     path: "/innova-crysta-on-rent-in-pune",
//   },
//   {
//     name: "Ertiga Hire in Pune",
//     path: "/ertiga-hire-in-pune",
//   },
//   {
//     name: "Pune to Shirdi Cab",
//     path: "/pune-to-shirdi-cab",
//   },
//   {
//     name: "Pune to Mumbai Cab",
//     path: "/pune-to-mumbai-cab",
//   },
//   {
//     name: "Pune to Mumbai Airport Cab",
//     path: "/pune-to-mumbai-airport-cab",
//   },
//   {
//     name: "Pune to Mahabaleshwar Cab",
//     path: "/pune-to-mahabaleshwar-cab",
//   },
//   {
//     name: "Pune to Shirdi Taxi",
//     path: "/pune-to-shirdi-taxi",
//   },
//   {
//     name: "Taxi Service in Pune",
//     path: "/taxi-service-in-pune",
//   },
//   {
//     name: "Pune to Bhimashankar Cab",
//     path: "/pune-to-bhimashankar-cab",
//   },
//   {
//     name: "Pune Mumbai Cab",
//     path: "/pune-mumbai-cab",
//   },
//   {
//     name: "Pune to Shirdi Cab Charges",
//     path: "/pune-to-shirdi-cab-charges",
//   },
//   {
//     name: "Pune to Mumbai Taxi",
//     path: "/pune-to-mumbai-taxi",
//   },
//   {
//     name: "Cab Booking in Pune",
//     path: "/cab-booking-in-pune",
//   },
//   {
//     name: "Pune to Goa Cab",
//     path: "/pune-to-goa-cab",
//   },
//   {
//     name: "Outstation Cabs Pune",
//     path: "/outstation-cabs-pune",
//   },
//   {
//     name: "Pune to Kolhapur Cab",
//     path: "/pune-to-kolhapur-cab",
//   },
//   {
//     name: "Cheapest Cab Service in Pune",
//     path: "/cheapest-cab-service-in-pune",
//   },
//   {
//     name: "Pune Mumbai Airport Drop",
//     path: "/pune-mumbai-airport-drop",
//   },
//   {
//     name: "Pune to Shirdi Cab Service",
//     path: "/pune-to-shirdi-cab-service",
//   },
//   {
//     name: "Taxi in Pune",
//     path: "/taxi-in-pune",
//   },
//   {
//     name: "Innova on Rent in Pune",
//     path: "/innova-on-rent-in-pune",
//   },
//   {
//     name: "Pune to Aurangabad Cab Service",
//     path: "/pune-to-aurangabad-cab-service",
//   },
//   {
//     name: "Pune to Shirdi Cab Booking",
//     path: "/pune-to-shirdi-cab-booking",
//   },
//   {
//     name: "Pune to Shirdi Taxi Drop",
//     path: "/pune-to-shirdi-taxi-drop",
//   },
//   {
//     name: "Best Cab Service in Pune",
//     path: "/best-cab-service-in-pune",
//   },
//   {
//     name: "Pune to Ashtavinayak Cab Service",
//     path: "/pune-to-ashtavinayak-cab-service",
//   },
//   {
//     name: "Pune to Jyotirlinga Darshan Package",
//     path: "/pune-to-jyotirlinga-darshan-package",
//   },
//   {
//     name: "Pune to Akkalkot Cab Service",
//     path: "/pune-to-akkalkot-cab-service",
//   },
//   {
//     name: "Pune to Grishneshwar Jyotirlinga Cab",
//     path: "/pune-to-grishneshwar-jyotirlinga-cab",
//   },
//   {
//     name: "Pune to Alibaug Cab Service",
//     path: "/pune-to-alibaug-cab-service",
//   },
//      {
//     name: "Pune to Jyotiba Cab Service",
//     path: "/pune-to-jyotiba-cab-service",
//   },

//     ],
//   },
//   {
//     title: "Popular Outstation Routes",
//     links: [
     
     
   
//   {
//     name: "Pune to Bangalore Cab Service",
//     path: "/pune-to-bangalore-cab-service",
//   },
//   {
//     name: "Pune to Gujarat Cab Service",
//     path: "/pune-to-gujarat-cab-service",
//   },
//   {
//     name: "Pune to Nagpur Cab Service",
//     path: "/pune-to-nagpur-cab-service",
//   },
//   {
//     name: "Pune to Ahmednagar Cab Service",
//     path: "/pune-to-ahmednagar-cab-service",
//   },
//   {
//     name: "Pune to Latur Cab Service",
//     path: "/pune-to-latur-cab-service",
//   },
//   {
//     name: "Pune to Mumbai Darshan Cab",
//     path: "/pune-to-mumbai-darshan-cab",
//   },
//   {
//     name: "Pune to Satara Cab",
//     path: "/pune-to-satara-cab-service",
//   },
//   {
//     name: "Pune to Sangli Cab",
//     path: "/pune-to-sangli-cab-service",
//   },
//   {
//     name: "Pune to Solapur Cab Service",
//     path: "/pune-to-solapur-cab-service",
//   },
//   {
//     name: "Pune Airport Cab Service",
//     path: "/pune-airport-cab-service",
//   },
//   {
//     name: "Pune to Outstation Cabs ",
//     path: "/outstation-cab-service-in-pune",
//   }, 
//       {
//     name: "Pune to Rajasthan Cab",
//     path: "/pune-to-rajasthan-cab-service",
//   },
//   {
//     name: "Pune to Sambhajinagar Cab",
//     path: "/pune-to-sambhajinagar-cab-service",
//   },
//   {
//     name: "Pune to Dhule Cab",
//     path: "/pune-to-dhule-cab-service",
//   },
//   {
//     name: "Pune to Jalna Cab",
//     path: "/pune-to-jalna-cab-service",
//   },
//   {
//     name: "Pune to Telangana Cab",
//     path: "/pune-to-telangana-cab",
//   },
//   {
//     name: "Pune to Indore Cab",
//     path: "/pune-to-indore-cab",
//   },
//   {
//     name: "Pune Taxi Service",
//     path: "/pune-taxi-service",
//   },
//   {
//     name: "Pune One Way Cab Service",
//     path: "/pune-one-way-cab-service",
//   },
//   {
//     name: "Pune Local and Outstation Cab",
//     path: "/pune-local-and-outstation-cab",
//   },
//   {
//     name: "Pune to Jalgaon Cab Service",
//     path: "/pune-to-jalgaon-cab-service",
//   },
//   {
//     name: "Pune to Thane Cab",
//     path: "/pune-to-thane-cab",
//   },
//   {
//     name: "Pune to Panvel Cabs",
//     path: "/pune-to-panvel-cabs",
//   },
//   {
//     name: "Pune to Nanded Cab Service",
//     path: "/pune-to-nanded-cab-service",
//   },
//   {
//     name: "Pune to Surat Cab",
//     path: "/pune-to-surat-cab",
//   },
//   {
//     name: "Pune to Ahmedabad Cab",
//     path: "/pune-to-ahmedabad-cab",
//   },
//   {
//     name: "Pune to Igatpuri Taxi",
//     path: "/pune-to-igatpuri-taxi",
//   },
//   {
//     name: "Pune to Tamhini Ghat Cab",
//     path: "/pune-to-tamhini-ghat-cab",
//   },
//   {
//     name: "Pune to Trimbakeshwar Cab Service",
//     path: "/pune-to-trimbakeshwar-cab-service",
//   },
//   {
//     name: "Pune to Ashtavinayak Darshan Cab",
//     path: "/pune-to-ashtavinayak-darshan-cab",
//   },
//   {
//     name: "Pune to Jejuri Cab Service",
//     path: "/pune-to-jejuri-cab-service",
//   },
//   {
//     name: "Pune to Aundha Nagnath Cab",
//     path: "/pune-to-aundha-nagnath-cab",
//   },
//   {
//     name: "Pune to Konkan Darshan Cab",
//     path: "/pune-to-konkan-darshan-cab",
//   },
//   {
//     name: "Cab Service in Pimpri Chinchwad",
//     path: "/cab-service-in-pimpri-chinchwad",
//   },
//   {
//     name: "Pune Innova Cabs",
//     path: "/pune-innova-cabs",
//   },
//   {
//     name: "Best Outstation Cab Service in Pune",
//     path: "/best-outstation-cab-service-in-pune",
//   },
//   {
//     name: "Pune to Panchgani Cabs",
//     path: "/pune-to-panchgani-cabs",
//   },
//   {
//     name: "Hinjewadi Cab Service",
//     path: "/hinjewadi-cab-service",
//   },
//   {
//     name: "Navi Mumbai International Airport Cabs",
//     path: "/navi-mumbai-international-airport-cabs",
//   },
//   {
//     name: "Cab Service in Kharadi",
//     path: "/cab-service-in-kharadi",
//   },
//   {
//     name: "Cab Service in Wagholi",
//     path: "/cab-service-in-wagholi",
//   },
//   {
//     name: "Cab Service in Mundhwa",
//     path: "/cab-service-in-mundhwa",
//   },
//   {
//     name: "Cab Service in Kalyani Nagar",
//     path: "/cab-service-in-kalyani-nagar",
//   },
//   {
//     name: "Cab Service in Kothrud",
//     path: "/cab-service-in-kothrud",
//   },
//   {
//     name: "Pune to Ahilyanagar Cabs",
//     path: "/pune-to-ahilyanagar-cabs",
//   },
//   {
//     name: "One Way Cab Pune to Mumbai",
//     path: "/one-way-cab-pune-to-mumbai",
//   },
//   {
//     name: "Pune to Mumbai International Airport Cab",
//     path: "/pune-to-mumbai-international-airport-cab",
//   },
//   {
//     name: "Pune Taxi Services in Pune",
//     path: "/pune-taxi-services-in-pune",
//   },
//   {
//     name: "Cab Service in Ravet Pune",
//     path: "/cab-service-in-ravet-pune",
//   },
 
//   {
//     name: "Wedding Car Rental Pune",
//     path: "/wedding-car-rental-pune",
//   },
//   {
//     name: "Ertiga On Rent in Pune",
//     path: "/ertiga-on-rent-in-pune",
//   },
  
//     ],
//   },
//   {
//     title: "Our Fleets",
//     links: [
     
//     {
//     name: "Ertiga on Rent in Pimpri Chinchwad",
//     path: "/ertiga-on-rent-in-pimpri-chinchwad",
//   },
//   {
//     name: "Pune to Mumbai One Way Cab",
//     path: "/pune-to-mumbai-one-way-cab",
//   },
//   {
//     name: "Pune Mumbai Car Hire",
//     path: "/pune-mumbai-car-hire",
//   },
//   {
//     name: "Pune to Mumbai Taxi Fare",
//     path: "/pune-to-mumbai-taxi-fare",
//   },
//   {
//     name: "Pune to Mumbai Online Cab Booking",
//     path: "/pune-to-mumbai-online-cab-booking",
//   },
//   {
//     name: "Pimpri Chinchwad to Mumbai Cab",
//     path: "/pimpri-chinchwad-to-mumbai-cab",
//   },
//   {
//     name: "Baner to Mumbai Cabs",
//     path: "/baner-to-mumbai-cabs",
//   },
//   {
//     name: "Hinjewadi to Mumbai Cabs",
//     path: "/hinjewadi-to-mumbai-cabs",
//   },
//   {
//     name: "Pimple Saudagar to Mumbai Cab Service",
//     path: "/pimple-saudagar-to-mumbai-cab-service",
//   },
//   {
//     name: "Wakad to Mumbai Cabs",
//     path: "/wakad-to-mumbai-cabs",
//   },
//   {
//     name: "Hadapsar to Mumbai Cabs",
//     path: "/hadapsar-to-mumbai-cabs",
//   },
//   {
//     name: "Kalyani Nagar to Mumbai Taxi",
//     path: "/kalyani-nagar-to-mumbai-taxi",
//   },
//   {
//     name: "Koregaon Park to Mumbai Cabs",
//     path: "/koregaon-park-to-mumbai-cabs",
//   },
//   {
//     name: "Kothrud to Mumbai Cabs",
//     path: "/kothrud-to-mumbai-cabs",
//   }, 
//       {
//     name: "Kharadi to Mumbai Cabs",
//     path: "/kharadi-to-mumbai-cabs",
//   },
//   {
//     name: "Shivajinagar to Mumbai Cabs",
//     path: "/shivajinagar-to-mumbai-cabs",
//   },
//   {
//     name: "Pune to Mumbai Ertiga Cab",
//     path: "/pune-to-mumbai-ertiga-cab",
//   },
//   {
//     name: "Pune to Mumbai Innova Crysta Cabs",
//     path: "/pune-to-mumbai-innova-crysta-cabs",
//   },
//   {
//     name: "Pune to Mumbai Sedan Cab",
//     path: "/pune-to-mumbai-sedan-cab",
//   },
//   {
//     name: "Kondhwa to Mumbai Cabs",
//     path: "/kondhwa-to-mumbai-cabs",
//   },
//   {
//     name: "Viman Nagar to Mumbai Cabs",
//     path: "/viman-nagar-to-mumbai-cabs",
//   },
//   {
//     name: "Katraj to Mumbai Cab Service",
//     path: "/katraj-to-mumbai-cab-service",
//   },
//   {
//     name: "Pune Station to Mumbai Cabs Service",
//     path: "/pune-station-to-mumbai-cabs-service",
//   },
//   {
//     name: "Boat Club Road to Mumbai Cabs",
//     path: "/boat-club-road-to-mumbai-cabs",
//   },
//   {
//     name: "Vishrantwadi to Mumbai Cabs",
//     path: "/vishrantwadi-to-mumbai-cabs",
//   },
//   {
//     name: "Alandi to Mumbai Cabs Service",
//     path: "/alandi-to-mumbai-cabs-service",
//   },
//   {
//     name: "Wagholi to Mumbai Cabs",
//     path: "/wagholi-to-mumbai-cabs",
//   },
//   {
//     name: "Pune to Mumbai Round Trip Cab Fare",
//     path: "/pune-to-mumbai-round-trip-cab-fare",
//   },
//   {
//     name: "Pune to Mumbai Cab Booking",
//     path: "/pune-to-mumbai-cab-booking",
//   },
//   {
//     name: "Book Cab from Pune to Mumbai",
//     path: "/book-cab-from-pune-to-mumbai",
//   },
//   {
//     name: "Pune to Navi Mumbai Airport Cab",
//     path: "/pune-to-navi-mumbai-airport-cab",
//   },
//   {
//     name: "Pune to Navi Mumbai Cab",
//     path: "/pune-to-navi-mumbai-cab",
//   },
//   {
//     name: "Pune to Navi Mumbai Innova Crysta",
//     path: "/pune-to-navi-mumbai-innova-crysta",
//   },

//   {
//     name: "Pune to Mumbai Airport Drop Innova",
//     path: "/pune-to-mumbai-airport-drop-innova",
//   },
//   {
//     name: "Pune Mulund Cab Service",
//     path: "/pune-mulund-cab-service",
//   },
//   {
//     name: "Pune to Mumbai Darshan Package",
//     path: "/pune-to-mumbai-darshan-package",
//   },
//   {
//     name: "Pune to Dadar Cab",
//     path: "/pune-to-dadar-cab",
//   },
//   {
//     name: "Pune to Bandra Cab",
//     path: "/pune-to-bandra-cab",
//   },
//   {
//     name: "Pune to Vasai & Virar Cab",
//     path: "/pune-to-vasai-virar-cab",
//   },
//   {
//     name: "Pune to Powai Cab",
//     path: "/pune-to-powai-cab",
//   },
//   {
//     name: "Pune Mumbai Taxi Service",
//     path: "/pune-mumbai-taxi-service",
//   },
//   {
//     name: "Pune to Mira Road Cab",
//     path: "/pune-to-mira-road-cab",
//   },
//   {
//     name: "Pune to Mumbai Airport Return Cab",
//     path: "/pune-to-mumbai-airport-return-cab",
//   },
//   {
//     name: "Pune to Borivali Cab",
//     path: "/pune-to-borivali-cab",
//   },
//   {
//     name: "Pune to Kalyan Cab",
//     path: "/pune-to-kalyan-cab",
//   },
//   {
//     name: "Taxi From Pune to Mumbai Airport",
//     path: "/taxi-from-pune-to-mumbai-airport",
//   },
//   {
//     name: "Pune to Mumbai Airport Innova Crysta",
//     path: "/pune-to-mumbai-airport-innova-crysta",
//   },
//   {
//     name: "Pune to Mumbai Airport Ertiga Cab",
//     path: "/pune-to-mumbai-airport-ertiga-cab",
//   },
//   {
//     name: "Best Cab Service Pune to Mumbai",
//     path: "/best-cab-service-pune-to-mumbai",
//   },
//   {
//     name: "Pune Airport to Mumbai Airport Cab",
//     path: "/pune-airport-to-mumbai-airport-cab",
//   },
//   {
//     name: "Rumion Cab Service Pune",
//     path: "/rumion-cab-service-pune",
//   },
//     ],
//   },
// ];

// const quickLinks = [
//   { name: "Home", path: "/" },
//   { name: "About Us", path: "/about" },
//   { name: "Our Fleets", path: "/our-fleets" },
//   { name: "Gallery", path: "/gallery" },
//   { name: "Career", path: "/career" },
//   { name: "Enquiry", path: "/enquiry" },
//   { name: "Online Payment", path: "/online-payment" },
//   { name: "Contact Us", path: "/contact" },
//   {
//     name: "Terms & Conditions",
//     path: "/terms-and-conditions",
//   },
//   {
//     name: "Privacy Policy",
//     path: "/privacy-policy",
//   },
// ];

// const Footer = () => {
//   const whatsappMessage = encodeURIComponent(
//     "Hello Pune Taxi Services Team, I want to book a cab for my upcoming trip. Please share vehicle availability, rental charges and booking details. Thank you!"
//   );

//   const whatsappLink =
//     `https://wa.me/${CONTACT.whatsapp}?text=${whatsappMessage}`;

//   return (
//     <footer className="footer footer-four pts-footer">

//       {/* FOOTER BOOKING STRIP */}

//       <div className="pts-footer-booking-strip">
//         <div className="container">

//           <div className="pts-footer-booking-inner">

//             <div className="pts-footer-booking-content">

//               <div className="pts-footer-booking-icon">
//                 <i className="fas fa-taxi" />
//               </div>

//               <div>
//                 <span>YOUR JOURNEY, OUR PRIORITY</span>

//                 <h3>
//                   Planning Your Next Trip?
//                 </h3>

//                 <p>
//                   Book your preferred cab with Pune Taxi Services.
//                 </p>
//               </div>

//             </div>

//             <div className="pts-footer-booking-actions">

//               <a
//                 href={CONTACT.phoneLink}
//                 className="pts-footer-call-btn"
//               >
//                 <i className="fas fa-phone-alt" />
//                 {CONTACT.phone}
//               </a>

//               <a
//                 href={whatsappLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="pts-footer-whatsapp-btn"
//               >
//                 <i className="fab fa-whatsapp" />
//                 Book Your Cab
//               </a>

//             </div>

//           </div>

//         </div>
//       </div>

//       {/* FOOTER TOP */}

//       <div className="footer-top pts-footer-top">
//         <div className="container">

//           <div className="row g-4">

//             {/* FOOTER CONTACT */}

//             <div className="col-12 col-lg-3">

//               <div className="footer-contact footer-widget">

//                 <div className="footer-logo pts-footer-logo">

//                   <Link to="/" aria-label="Pune Taxi Services Home">

//                     <img
//                       src="/images/logo.jpg"
//                       className="img-fluid"
//                       alt="Pune Taxi Services Logo"
//                       loading="lazy"
//                     />

//                   </Link>

//                 </div>

//                 <div className="footer-contact-info">

//                   <p className="pts-footer-description">
//                     Pune Taxi Services offers convenient local,
//                     airport and outstation cab services for
//                     personal, family and corporate travel.
//                     Choose from comfortable cars, premium MUVs,
//                     Tempo Travellers and group travel vehicles
//                     for journeys across Pune, Mumbai,
//                     Maharashtra and India.
//                   </p>

//                   {/* PHONE */}

//                   <div className="pts-footer-contact-item">

//                     <span className="pts-footer-contact-icon">
//                       <i className="fas fa-phone-alt" />
//                     </span>

//                     <div>
//                       <small>Call for Booking</small>

//                       <a href={CONTACT.phoneLink}>
//                         {CONTACT.phone}
//                       </a>
//                     </div>

//                   </div>

//                   {/* EMAIL */}

//                   <div className="pts-footer-contact-item">

//                     <span className="pts-footer-contact-icon">
//                       <i className="fas fa-envelope" />
//                     </span>

//                     <div>
//                       <small>Email Us</small>

//                       <a href={`mailto:${CONTACT.email}`}>
//                         {CONTACT.email}
//                       </a>
//                     </div>

//                   </div>

//                   {/* OFFICE ADDRESS */}

//                   <div className="pts-footer-contact-item">

//                     <span className="pts-footer-contact-icon">
//                       <i className="fas fa-map-marker-alt" />
//                     </span>

//                     <div>
//                       <small>Our Office Address</small>

//                       <h6>Pune Taxi Services</h6>

//                       <address>
//                         Anurag Complex, Pune Solapur Road,
//                         Gulmohar Park Kamte Vasti,
//                         Loni Kalbhor Toll Naka,
//                         Haveli, Pune - 412307,
//                         Maharashtra, India.
//                       </address>
//                     </div>

//                   </div>

//                 </div>

//                 {/* OFFICE LOCATION MAP */}

//                 <div className="pts-footer-map">

//                   <iframe
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.1925289798523!2d73.9933404!3d18.4926496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2e93d16cd13a1%3A0x9ed3c5f1ddec8af6!2sAnurag%20complex!5e1!3m2!1sen!2sin!4v1795671773210!5m2!1sen!2sin"
//                     width="100%"
//                     height="180"
//                     title="Pune Taxi Services Office Location"
//                     style={{ border: 0 }}
//                     allowFullScreen
//                     loading="lazy"
//                     referrerPolicy="strict-origin-when-cross-origin"
//                   />

//                 </div>

//                 {/* CONTACT & SOCIAL ICONS */}

//                 <div className="pts-footer-social">

//                   <a
//                     href={whatsappLink}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     aria-label="Contact us on WhatsApp"
//                   >
//                     <i className="fab fa-whatsapp" />
//                   </a>

//                   <a
//                     href={CONTACT.phoneLink}
//                     aria-label="Call Pune Taxi Services"
//                   >
//                     <i className="fas fa-phone-alt" />
//                   </a>

//                   <a
//                     href={`mailto:${CONTACT.email}`}
//                     aria-label="Email Pune Taxi Services"
//                   >
//                     <i className="fas fa-envelope" />
//                   </a>

//                   <a
//                     href={CONTACT.website}
//                     aria-label="Pune Taxi Services Website"
//                   >
//                     <i className="fas fa-globe" />
//                   </a>

//                   <a
//                     href="https://www.google.com/maps/search/?api=1&query=18.4926496,73.9933404"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     aria-label="View office location on Google Maps"
//                   >
//                     <i className="fas fa-map-marker-alt" />
//                   </a>

//                 </div>

//               </div>

//             </div>

//             {/* FOOTER MENUS */}

//             <div className="col-12 col-lg-9">

//               <div className="row g-4">

//                 {footerMenus.map((menu) => (

//                   <div
//                     className="col-12 col-md-4"
//                     key={menu.title}
//                   >

//                     <div className="footer-widget footer-menu pts-footer-menu">

//                       <h5 className="footer-title">
//                         {menu.title}
//                       </h5>

//                       <ul className="pts-footer-links">

//                         {menu.links.map((link) => (

//                           <li key={link.path}>

//                             <Link to={link.path}>

//                               <i
//                                 className="fas fa-angle-right"
//                                 aria-hidden="true"
//                               />

//                               <span>{link.name}</span>

//                             </Link>

//                           </li>

//                         ))}

//                       </ul>

//                     </div>

//                   </div>

//                 ))}

//               </div>

           

//               {/* TRAVEL FEATURES */}

//               <div className="pts-footer-features">

//                 <div className="pts-footer-feature">

//                   <i className="fas fa-car-side" />

//                   <div>
//                     <strong>Comfortable Vehicles</strong>
//                     <small>Multiple Fleet Options</small>
//                   </div>

//                 </div>

//                 <div className="pts-footer-feature">

//                   <i className="fas fa-user-tie" />

//                   <div>
//                     <strong>Driver Assistance</strong>
//                     <small>Convenient Travel</small>
//                   </div>

//                 </div>

//                 <div className="pts-footer-feature">

//                   <i className="fas fa-route" />

//                   <div>
//                     <strong>Pan India Travel</strong>
//                     <small>Local & Outstation</small>
//                   </div>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>
//       </div>

//       {/* FOOTER BOTTOM */}

//       <div className="footer-bottom pts-footer-bottom">

//         <div className="container">

//           <div className="copyright pts-footer-copyright">

//             <p className="copyright-text">

//               All Rights Reserved &copy;{" "}
//               {new Date().getFullYear()}{" "}

//               <Link to="/">
//                 Pune Taxi Services
//               </Link>

//               <span className="pts-footer-separator">|</span>

//               Developed By{" "}

//               <a
//                 href="https://www.dexterintelligence.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Dexter Intelligence
//               </a>

//               <span className="pts-footer-separator">|</span>

//               Hosted By{" "}

//               <a
//                 href="https://www.urvahosting.com/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Urva Hosting
//               </a>

//             </p>

//           </div>

//         </div>

//       </div>

//     </footer>
//   );
// };

// export default Footer;





import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const CONTACT = {
  name: "Pune Taxi Services",
  phone: "+91 9552525757",
  phoneLink: "tel:+919552525757",
  whatsapp: "919552525757",
  email: "booking@punetaxiservices.com",
  website: "https://www.punetaxiservices.com/",
};

const footerMenus = [
  {
    title: "Our Services",
    links: [
       {
    name: "Sedan Cab Service Pune",
    path: "/sedan-cab-service-pune",
  },
  {
    name: "Hyundai Xcent Cabs in Pune",
    path: "/hyundai-xcent-cabs-in-pune",
  },
  {
    name: "Swift Dzire on Rent in Pune",
    path: "/swift-dzire-on-rent-in-pune",
  },
  {
    name: "Aura Cab Service in Pune",
    path: "/hyundai-aura-cab-service-in-pune",
  },
  {
    name: "Pune Darshan Sedan Cab Booking",
    path: "/pune-darshan-sedan-cab-booking",
  },
  {
    name: "Pune to Ayodhya Tour Package",
    path: "/pune-to-ayodhya-tour-package",
  },
  {
    name: "Pune to Mahabaleshwar Sedan Cab",
    path: "/pune-to-mahabaleshwar-sedan-cab",
  },
  {
    name: "Pune Airport Cab Sedan Service",
    path: "/pune-airport-cab-sedan-service",
  },
  {
    name: "Pune to Shirdi Sedan Cabs",
    path: "/pune-to-shirdi-sedan-cabs",
  },
  {
    name: "Sedan Cab Booking Pune",
    path: "/sedan-cab-booking-pune",
  },
  {
    name: "Pune Hyundai Aura Cab",
    path: "/pune-hyundai-aura-cab",
  },
  {
    name: "Pune to Lonavala Sedan Cabs",
    path: "/pune-to-lonavala-sedan-cabs",
  },
  {
    name: "Online Sedan Cab Booking Pune",
    path: "/online-sedan-cab-booking-pune",
  },
  {
    name: "Pune to Vidarbha Cab Service",
    path: "/pune-to-vidarbha-cab-service",
  },
  {
    name: "Pune to Hyderabad Cab",
    path: "/pune-to-hyderabad-cab",
  },
  {
    name: "Pune to Ujjain Cab",
    path: "/pune-to-ujjain-cab",
  },
  {
    name: "Corporate Cab Service Pune",
    path: "/corporate-cab-service-pune",
  },
  {
    name: "Pune Railway Station Cab Service",
    path: "/pune-railway-station-cab-service",
  },
  {
    name: "Cheap Cabs in Pune",
    path: "/cheap-cabs-in-pune",
  },
  {
    name: "Online Cab Booking Pune",
    path: "/online-cab-booking-pune",
  },
  {
    name: "Cabs in Pune",
    path: "/cabs-in-pune",
  },
  {
    name: "Innova Crysta On Rent in Pune",
    path: "/innova-crysta-on-rent-in-pune",
  },
  {
    name: "Ertiga Hire in Pune",
    path: "/ertiga-hire-in-pune",
  },
  {
    name: "Pune to Shirdi Cab",
    path: "/pune-to-shirdi-cab",
  },
  {
    name: "Pune to Mumbai Cab",
    path: "/pune-to-mumbai-cab",
  },
  {
    name: "Pune to Mumbai Airport Cab",
    path: "/pune-to-mumbai-airport-cab",
  },
  {
    name: "Pune to Mahabaleshwar Cab",
    path: "/pune-to-mahabaleshwar-cab",
  },
  {
    name: "Pune to Shirdi Taxi",
    path: "/pune-to-shirdi-taxi",
  },
  {
    name: "Taxi Service in Pune",
    path: "/taxi-service-in-pune",
  },
  {
    name: "Pune to Bhimashankar Cab",
    path: "/pune-to-bhimashankar-cab",
  },
  {
    name: "Pune Mumbai Cab",
    path: "/pune-mumbai-cab",
  },
  {
    name: "Pune to Shirdi Cab Charges",
    path: "/pune-to-shirdi-cab-charges",
  },
  {
    name: "Pune to Mumbai Taxi",
    path: "/pune-to-mumbai-taxi",
  },
  {
    name: "Cab Booking in Pune",
    path: "/cab-booking-in-pune",
  },
  {
    name: "Pune to Goa Cab",
    path: "/pune-to-goa-cab",
  },
  {
    name: "Outstation Cabs Pune",
    path: "/outstation-cabs-pune",
  },
  {
    name: "Pune to Kolhapur Cab",
    path: "/pune-to-kolhapur-cab",
  },
  {
    name: "Cheapest Cab Service in Pune",
    path: "/cheapest-cab-service-in-pune",
  },
  {
    name: "Pune Mumbai Airport Drop",
    path: "/pune-mumbai-airport-drop",
  },
  {
    name: "Pune to Shirdi Cab Service",
    path: "/pune-to-shirdi-cab-service",
  },
  {
    name: "Taxi in Pune",
    path: "/taxi-in-pune",
  },
  {
    name: "Innova on Rent in Pune",
    path: "/innova-on-rent-in-pune",
  },
  {
    name: "Pune to Aurangabad Cab Service",
    path: "/pune-to-aurangabad-cab-service",
  },
  {
    name: "Pune to Shirdi Cab Booking",
    path: "/pune-to-shirdi-cab-booking",
  },
  {
    name: "Pune to Shirdi Taxi Drop",
    path: "/pune-to-shirdi-taxi-drop",
  },
  {
    name: "Best Cab Service in Pune",
    path: "/best-cab-service-in-pune",
  },
  {
    name: "Pune to Ashtavinayak Cab Service",
    path: "/pune-to-ashtavinayak-cab-service",
  },
  {
    name: "Pune to Jyotirlinga Darshan Package",
    path: "/pune-to-jyotirlinga-darshan-package",
  },
  {
    name: "Pune to Akkalkot Cab Service",
    path: "/pune-to-akkalkot-cab-service",
  },
  {
    name: "Pune to Grishneshwar Jyotirlinga Cab",
    path: "/pune-to-grishneshwar-jyotirlinga-cab",
  },
  {
    name: "Pune to Alibaug Cab Service",
    path: "/pune-to-alibaug-cab-service",
  },
     {
    name: "Pune to Jyotiba Cab Service",
    path: "/pune-to-jyotiba-cab-service",
  },

    ],
  },
  {
    title: "Popular Outstation Routes",
    links: [
     
     
   
  {
    name: "Pune to Bangalore Cab Service",
    path: "/pune-to-bangalore-cab-service",
  },
  {
    name: "Pune to Gujarat Cab Service",
    path: "/pune-to-gujarat-cab-service",
  },
  {
    name: "Pune to Nagpur Cab Service",
    path: "/pune-to-nagpur-cab-service",
  },
  {
    name: "Pune to Ahmednagar Cab Service",
    path: "/pune-to-ahmednagar-cab-service",
  },
  {
    name: "Pune to Latur Cab Service",
    path: "/pune-to-latur-cab-service",
  },
  {
    name: "Pune to Mumbai Darshan Cab",
    path: "/pune-to-mumbai-darshan-cab",
  },
  {
    name: "Pune to Satara Cab",
    path: "/pune-to-satara-cab-service",
  },
  {
    name: "Pune to Sangli Cab",
    path: "/pune-to-sangli-cab-service",
  },
  {
    name: "Pune to Solapur Cab Service",
    path: "/pune-to-solapur-cab-service",
  },
  {
    name: "Pune Airport Cab Service",
    path: "/pune-airport-cab-service",
  },
  {
    name: "Pune to Outstation Cabs ",
    path: "/outstation-cab-service-in-pune",
  }, 
      {
    name: "Pune to Rajasthan Cab",
    path: "/pune-to-rajasthan-cab-service",
  },
  {
    name: "Pune to Sambhajinagar Cab",
    path: "/pune-to-sambhajinagar-cab-service",
  },
  {
    name: "Pune to Dhule Cab",
    path: "/pune-to-dhule-cab-service",
  },
  {
    name: "Pune to Jalna Cab",
    path: "/pune-to-jalna-cab-service",
  },
  {
    name: "Pune to Telangana Cab",
    path: "/pune-to-telangana-cab",
  },
  {
    name: "Pune to Indore Cab",
    path: "/pune-to-indore-cab",
  },
  {
    name: "Pune Taxi Service",
    path: "/pune-taxi-service",
  },
  {
    name: "Pune One Way Cab Service",
    path: "/pune-one-way-cab-service",
  },
  {
    name: "Pune Local and Outstation Cab",
    path: "/pune-local-and-outstation-cab",
  },
  {
    name: "Pune to Jalgaon Cab Service",
    path: "/pune-to-jalgaon-cab-service",
  },
  {
    name: "Pune to Thane Cab",
    path: "/pune-to-thane-cab",
  },
  {
    name: "Pune to Panvel Cabs",
    path: "/pune-to-panvel-cabs",
  },
  {
    name: "Pune to Nanded Cab Service",
    path: "/pune-to-nanded-cab-service",
  },
  {
    name: "Pune to Surat Cab",
    path: "/pune-to-surat-cab",
  },
  {
    name: "Pune to Ahmedabad Cab",
    path: "/pune-to-ahmedabad-cab",
  },
  {
    name: "Pune to Igatpuri Taxi",
    path: "/pune-to-igatpuri-taxi",
  },
  {
    name: "Pune to Tamhini Ghat Cab",
    path: "/pune-to-tamhini-ghat-cab",
  },
  {
    name: "Pune to Trimbakeshwar Cab Service",
    path: "/pune-to-trimbakeshwar-cab-service",
  },
  {
    name: "Pune to Ashtavinayak Darshan Cab",
    path: "/pune-to-ashtavinayak-darshan-cab",
  },
  {
    name: "Pune to Jejuri Cab Service",
    path: "/pune-to-jejuri-cab-service",
  },
  {
    name: "Pune to Aundha Nagnath Cab",
    path: "/pune-to-aundha-nagnath-cab",
  },
  {
    name: "Pune to Konkan Darshan Cab",
    path: "/pune-to-konkan-darshan-cab",
  },
  {
    name: "Cab Service in Pimpri Chinchwad",
    path: "/cab-service-in-pimpri-chinchwad",
  },
  {
    name: "Pune Innova Cabs",
    path: "/pune-innova-cabs",
  },
  {
    name: "Best Outstation Cab Service in Pune",
    path: "/best-outstation-cab-service-in-pune",
  },
  {
    name: "Pune to Panchgani Cabs",
    path: "/pune-to-panchgani-cabs",
  },
  {
    name: "Hinjewadi Cab Service",
    path: "/hinjewadi-cab-service",
  },
  {
    name: "Navi Mumbai International Airport Cabs",
    path: "/navi-mumbai-international-airport-cabs",
  },
  {
    name: "Cab Service in Kharadi",
    path: "/cab-service-in-kharadi",
  },
  {
    name: "Cab Service in Wagholi",
    path: "/cab-service-in-wagholi",
  },
  {
    name: "Cab Service in Mundhwa",
    path: "/cab-service-in-mundhwa",
  },
  {
    name: "Cab Service in Kalyani Nagar",
    path: "/cab-service-in-kalyani-nagar",
  },
  {
    name: "Cab Service in Kothrud",
    path: "/cab-service-in-kothrud",
  },
  {
    name: "Pune to Ahilyanagar Cabs",
    path: "/pune-to-ahilyanagar-cabs",
  },
  {
    name: "One Way Cab Pune to Mumbai",
    path: "/one-way-cab-pune-to-mumbai",
  },
  {
    name: "Pune to Mumbai International Airport Cab",
    path: "/pune-to-mumbai-international-airport-cab",
  },
  {
    name: "Pune Taxi Services in Pune",
    path: "/pune-taxi-services-in-pune",
  },
  {
    name: "Cab Service in Ravet Pune",
    path: "/cab-service-in-ravet-pune",
  },
 
  {
    name: "Wedding Car Rental Pune",
    path: "/wedding-car-rental-pune",
  },
  {
    name: "Ertiga On Rent in Pune",
    path: "/ertiga-on-rent-in-pune",
  },
  
    ],
  },
  {
    title: "Our Fleets",
    links: [
     
    {
    name: "Ertiga on Rent in Pimpri Chinchwad",
    path: "/ertiga-on-rent-in-pimpri-chinchwad",
  },
  {
    name: "Pune to Mumbai One Way Cab",
    path: "/pune-to-mumbai-one-way-cab",
  },
  {
    name: "Pune Mumbai Car Hire",
    path: "/pune-mumbai-car-hire",
  },
  {
    name: "Pune to Mumbai Taxi Fare",
    path: "/pune-to-mumbai-taxi-fare",
  },
  {
    name: "Pune to Mumbai Online Cab Booking",
    path: "/pune-to-mumbai-online-cab-booking",
  },
  {
    name: "Pimpri Chinchwad to Mumbai Cab",
    path: "/pimpri-chinchwad-to-mumbai-cab",
  },
  {
    name: "Baner to Mumbai Cabs",
    path: "/baner-to-mumbai-cabs",
  },
  {
    name: "Hinjewadi to Mumbai Cabs",
    path: "/hinjewadi-to-mumbai-cabs",
  },
  {
    name: "Pimple Saudagar to Mumbai Cab Service",
    path: "/pimple-saudagar-to-mumbai-cab-service",
  },
  {
    name: "Wakad to Mumbai Cabs",
    path: "/wakad-to-mumbai-cabs",
  },
  {
    name: "Hadapsar to Mumbai Cabs",
    path: "/hadapsar-to-mumbai-cabs",
  },
  {
    name: "Kalyani Nagar to Mumbai Taxi",
    path: "/kalyani-nagar-to-mumbai-taxi",
  },
  {
    name: "Koregaon Park to Mumbai Cabs",
    path: "/koregaon-park-to-mumbai-cabs",
  },
  {
    name: "Kothrud to Mumbai Cabs",
    path: "/kothrud-to-mumbai-cabs",
  }, 
      {
    name: "Kharadi to Mumbai Cabs",
    path: "/kharadi-to-mumbai-cabs",
  },
  {
    name: "Shivajinagar to Mumbai Cabs",
    path: "/shivajinagar-to-mumbai-cabs",
  },
  {
    name: "Pune to Mumbai Ertiga Cab",
    path: "/pune-to-mumbai-ertiga-cab",
  },
  {
    name: "Pune to Mumbai Innova Crysta Cabs",
    path: "/pune-to-mumbai-innova-crysta-cabs",
  },
  {
    name: "Pune to Mumbai Sedan Cab",
    path: "/pune-to-mumbai-sedan-cab",
  },
  {
    name: "Kondhwa to Mumbai Cabs",
    path: "/kondhwa-to-mumbai-cabs",
  },
  {
    name: "Viman Nagar to Mumbai Cabs",
    path: "/viman-nagar-to-mumbai-cabs",
  },
  {
    name: "Katraj to Mumbai Cab Service",
    path: "/katraj-to-mumbai-cab-service",
  },
  {
    name: "Pune Station to Mumbai Cabs Service",
    path: "/pune-station-to-mumbai-cabs-service",
  },
  {
    name: "Boat Club Road to Mumbai Cabs",
    path: "/boat-club-road-to-mumbai-cabs",
  },
  {
    name: "Vishrantwadi to Mumbai Cabs",
    path: "/vishrantwadi-to-mumbai-cabs",
  },
  {
    name: "Alandi to Mumbai Cabs Service",
    path: "/alandi-to-mumbai-cabs-service",
  },
  {
    name: "Wagholi to Mumbai Cabs",
    path: "/wagholi-to-mumbai-cabs",
  },
  {
    name: "Pune to Mumbai Round Trip Cab Fare",
    path: "/pune-to-mumbai-round-trip-cab-fare",
  },
  {
    name: "Pune to Mumbai Cab Booking",
    path: "/pune-to-mumbai-cab-booking",
  },
  {
    name: "Book Cab from Pune to Mumbai",
    path: "/book-cab-from-pune-to-mumbai",
  },
  {
    name: "Pune to Navi Mumbai Airport Cab",
    path: "/pune-to-navi-mumbai-airport-cab",
  },
  {
    name: "Pune to Navi Mumbai Cab",
    path: "/pune-to-navi-mumbai-cab",
  },
  {
    name: "Pune to Navi Mumbai Innova Crysta",
    path: "/pune-to-navi-mumbai-innova-crysta",
  },

  {
    name: "Pune to Mumbai Airport Drop Innova",
    path: "/pune-to-mumbai-airport-drop-innova",
  },
  {
    name: "Pune Mulund Cab Service",
    path: "/pune-mulund-cab-service",
  },
  {
    name: "Pune to Mumbai Darshan Package",
    path: "/pune-to-mumbai-darshan-package",
  },
  {
    name: "Pune to Dadar Cab",
    path: "/pune-to-dadar-cab",
  },
  {
    name: "Pune to Bandra Cab",
    path: "/pune-to-bandra-cab",
  },
  {
    name: "Pune to Vasai & Virar Cab",
    path: "/pune-to-vasai-virar-cab",
  },
  {
    name: "Pune to Powai Cab",
    path: "/pune-to-powai-cab",
  },
  {
    name: "Pune Mumbai Taxi Service",
    path: "/pune-mumbai-taxi-service",
  },
  {
    name: "Pune to Mira Road Cab",
    path: "/pune-to-mira-road-cab",
  },
  {
    name: "Pune to Mumbai Airport Return Cab",
    path: "/pune-to-mumbai-airport-return-cab",
  },
  {
    name: "Pune to Borivali Cab",
    path: "/pune-to-borivali-cab",
  },
  {
    name: "Pune to Kalyan Cab",
    path: "/pune-to-kalyan-cab",
  },
  {
    name: "Taxi From Pune to Mumbai Airport",
    path: "/taxi-from-pune-to-mumbai-airport",
  },
  {
    name: "Pune to Mumbai Airport Innova Crysta",
    path: "/pune-to-mumbai-airport-innova-crysta",
  },
  {
    name: "Pune to Mumbai Airport Ertiga Cab",
    path: "/pune-to-mumbai-airport-ertiga-cab",
  },
  {
    name: "Best Cab Service Pune to Mumbai",
    path: "/best-cab-service-pune-to-mumbai",
  },
  {
    name: "Pune Airport to Mumbai Airport Cab",
    path: "/pune-airport-to-mumbai-airport-cab",
  },
  {
    name: "Rumion Cab Service Pune",
    path: "/rumion-cab-service-pune",
  },
    ],
  },
];

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
  { name: "Our Fleets", path: "/our-fleets" },
  { name: "Gallery", path: "/gallery" },
  { name: "Career", path: "/career" },
  { name: "Enquiry", path: "/enquiry" },
  { name: "Online Payment", path: "/online-payment" },
  { name: "Contact Us", path: "/contact-us" },
  {
    name: "Terms & Conditions",
    path: "/terms-and-conditions",
  },
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
  },
];

const pickupAreas = ["Pune", "Pimpri-Chinchwad", "Hinjewadi", "Kharadi", "Hadapsar", "Kothrud", "Baner", "Wakad", "Chinchwad", "Viman Nagar", "Wagholi", "Kalyani Nagar", "Mundhwa", "Pune Airport", "Aundh", "Koregaon Park", "Magarpatta", "Bavdhan", "Pimple Saudagar", "Tingre Nagar", "Ravet", "Kondhwa", "Loni Kalbhor", "Shivajinagar", "Katraj", "Alandi", "Vishrantwadi", "Boat Club Road"];
const categories = ["All Services", "Pune & Outstation", "Mumbai & Beyond", "Vehicle Rentals", "Local Pickup Areas", "Darshan & Tours"];
const services = footerMenus.flatMap(menu => menu.links);
const matchesCategory = (link, category) => {
  const name = link.name.toLowerCase();
  switch (category) {
    case "Mumbai & Beyond": return /mumbai|thane|panvel|mulund|dadar|bandra|vasai|virar|powai|mira road|borivali|kalyan/.test(name);
    case "Vehicle Rentals": return /sedan|xcent|dzire|aura|innova|ertiga|rumion|rental|car hire|on rent/.test(name);
    case "Local Pickup Areas": return pickupAreas.some(area => name.includes(area.toLowerCase().replace("-", " "))) && !/pune to |mumbai|outstation/.test(name);
    case "Darshan & Tours": return /darshan|tour|shirdi|bhimashankar|jyotirlinga|ashtavinayak|akkalkot|jejuri|jyotiba|trimbakeshwar|ujjain|aundha|ayodhya/.test(name);
    case "Pune & Outstation": return /pune to |outstation|one way/.test(name);
    default: return true;
  }
};

const Footer = () => {
  const [category, setCategory] = useState("All Services");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(8);
  const whatsappLink = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Pune Taxi Services Team, I want to book a cab for my upcoming trip. Please share vehicle availability, rental charges and booking details. Thank you!")}`;
  const filtered = services.filter(link => matchesCategory(link, category) && `${link.name} ${link.path.replace(/-/g, " ")}`.toLowerCase().includes(search.trim().toLowerCase()));
  const visible = filtered.slice(0, limit);
  const mapLink = "https://www.google.com/maps/search/?api=1&query=18.4926496,73.9933404";
  return (
    <footer className="pts-footer">
      <div className="pts-wrap">
        <section className="pts-section pts-center">
          <span className="pts-eyebrow">Pune Taxi Services • Service Areas</span>
          <h2>Cab Pickups Across <em>Pune &amp; PCMC</em></h2>
          <p>Convenient pickup options for local travel, airport transfers, outstation trips and group journeys.</p>
          <div className="pts-areas">
            {pickupAreas.map(area => <button type="button" key={area} onClick={() => { setCategory("All Services"); setSearch(area.replace("-", " ")); setLimit(8); }}><i className="fas fa-map-marker-alt" aria-hidden="true" />{area}</button>)}
          </div>
        </section>
        <section className="pts-section" aria-label="Cab services and destinations">
          <div className="pts-route-head">
            <div><span className="pts-eyebrow">Explore Our Routes</span><h2>Popular Cab Services &amp; Destinations</h2><p>Explore our routes or search for your preferred cab service.</p></div>
            <label className="pts-search"><i className="fas fa-search" aria-hidden="true"/><input aria-label="Search destinations or services" placeholder="Search destinations or services" value={search} onChange={e => {setSearch(e.target.value); setLimit(8);}} />{search && <button type="button" aria-label="Clear search" onClick={() => {setSearch(""); setLimit(8);}}>×</button>}</label>
          </div>
          <div className="pts-filters">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => {setCategory(item); setLimit(8);}}>{item}</button>)}</div>
          <p className="pts-count" aria-live="polite">Showing {visible.length} of {filtered.length} matching services • {services.length} total links available</p>
          <div className="pts-routes">{visible.map(link => <Link className="pts-route" key={link.path} to={link.path}><i className="fas fa-car-side" aria-hidden="true"/><span>{link.name}</span><i className="fas fa-arrow-right" aria-hidden="true"/></Link>)}</div>
          {!filtered.length && <p>No matching services. Try another destination or clear your search.</p>}
          <div className="pts-actions">{limit < filtered.length && <><button type="button" className="pts-primary" onClick={() => setLimit(n => n + 8)}>+ Show More Services</button><button type="button" onClick={() => setLimit(filtered.length)}>View All <i className="fas fa-chevron-down"/></button></>}{limit > 8 && <button type="button" onClick={() => setLimit(8)}>Show Less</button>}</div>
        </section>
        <section className="pts-section">
          <div className="pts-center"><span className="pts-eyebrow">Get In Touch</span><h2>Contact <em>Pune Taxi Services</em></h2><p>Contact our team for cab availability, pickup arrangements and booking information.</p></div>
          <div className="pts-contact-grid">
            <div className="pts-contact-card">
              <Link to="/" aria-label="Pune Taxi Services Home"><img className="pts-logo" src="/images/logo.jpg" alt="Pune Taxi Services Logo" loading="lazy"/></Link>
              <p>Pune Taxi Services offers local, airport and outstation cab services for personal, family and corporate travel. Choose from comfortable cars, premium MUVs, Tempo Travellers and group travel vehicles across Pune, Mumbai, Maharashtra and India.</p>
              <div className="pts-contact-line"><i className="fas fa-map-marker-alt"/><div><h3>Office Address</h3><address>Anurag Complex, Pune Solapur Road, Gulmohar Park Kamte Vasti, Loni Kalbhor Toll Naka, Haveli, Pune - 412307, Maharashtra, India.</address></div></div>
              <div className="pts-contact-line"><i className="fas fa-phone-alt"/><div><h3>Call for Cab Booking</h3><a href={CONTACT.phoneLink}>{CONTACT.phone}</a></div></div>
              <div className="pts-contact-line"><i className="fas fa-envelope"/><div><h3>Email Us</h3><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></div>
              <div className="pts-contact-actions"><a href={CONTACT.phoneLink}><i className="fas fa-phone-alt"/> Call Now</a><a href={whatsappLink} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"/> WhatsApp</a></div>
              <div className="pts-social"><a href={CONTACT.website} aria-label="Website"><i className="fas fa-globe"/></a><a href={mapLink} target="_blank" rel="noopener noreferrer" aria-label="Office directions"><i className="fas fa-map-marker-alt"/></a></div>
            </div>
            <div className="pts-map"><h3><i className="fas fa-map-marked-alt"/> Find Our Pune Office</h3><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.1925289798523!2d73.9933404!3d18.4926496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2e93d16cd13a1%3A0x9ed3c5f1ddec8af6!2sAnurag%20complex!5e1!3m2!1sen!2sin!4v1795671773210!5m2!1sen!2sin" title="Pune Taxi Services Office Location" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><a href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps <i className="fas fa-external-link-alt"/></a></div>
          </div>
        </section>
        <div className="pts-features">{[["fa-car-side","Comfortable Vehicles","Multiple Fleet Options"],["fa-user-tie","Driver Assistance","Convenient Travel"],["fa-route","Pan India Travel","Local & Outstation"]].map(([icon,title,desc]) => <div key={title}><i className={`fas ${icon}`}/><span><strong>{title}</strong><small>{desc}</small></span></div>)}</div>
        <div className="pts-booking"><div><span className="pts-eyebrow">Your Journey, Our Priority</span><h3>Planning Your Next Trip?</h3><p>Book your preferred cab with Pune Taxi Services.</p></div><a className="pts-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">Book Your Cab</a></div>
        <nav className="pts-quick" aria-label="Footer quick links">{quickLinks.map(link => <Link key={link.path} to={link.path}>{link.name}</Link>)}</nav>
      </div>
      <div className="pts-bottom">All Rights Reserved © {new Date().getFullYear()} <Link to="/">Pune Taxi Services</Link><span> | </span> Developed By <a href="https://www.dexterintelligence.com/" target="_blank" rel="noopener noreferrer">Dexter Intelligence</a><span> | </span> Hosted By <a href="https://www.urvahosting.com/" target="_blank" rel="noopener noreferrer">Urva Hosting</a></div>
    </footer>
  );
};
export default Footer;
