
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import HeroSection from './components/HeroSlider';
import AboutOne from './components/AboutSection';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import ContactInfo from './components/ContactInfo';
import Career from './components/Career';
import Enquiry from './components/Enquiry';
import Gallery from './pages/Gallery';
import OnlinePayment from './components/OnlinePayment';
import Services from './pages/Services';
import OurFleets from './pages/OurFleets';
import OurNetwork from './pages/OurNetwork';
import Footer from './components/Footer';
import Sedancabservicepune from './pages/Sedan Cab Service Pune';
import ScrollToTop from './components/ScrollToTop';
import Hyndaixcentcabinpune from './pages/Hyundai Xcent Cabs in Pune';
import Swiftdzireonrentinpune from './pages/Swift Dzire on Rent in Pune';
import Hyundaiauracabservice from './pages/Hyundai Aura Cab Service in Pune';
import Punedarshansedancabbooking from './pages/Pune Darshan Sedan Cab Booking';
import Punetoayodhyatourpackage from './pages/Pune to Ayodhya Tour Package';
import Punetomahabaleshwarsedan from './pages/Pune to Mahabaleshwar Sedan Cab';
import Puneairportcabsedanservice from './pages/Pune Airport Cab Sedan Service';
import Punetoshirdisedan from './pages/Pune to Shirdi Sedan Cabs';
import Sedancabbookingpune from './pages/Sedan Cab Booking Pune';
import Punehyundaiauracab from './pages/Pune Hyundai Aura Cab';
import Punetolonavalasedancabs from './pages/Pune to Lonavala Sedan Cabs';
import Onlinesedancabbooking from './pages/Online Sedan Cab Booking Pune';
import Punetovidharbhcabservice from './pages/Pune to Vidarbha Cab Service';
import Punetohyderabadcab from './pages/Pune to Hyderabad Cab';
import Punetoujjaincab from './pages/Pune to Ujjain Cab';
import Corporatecabservicepune from './pages/Corporate Cab Service Pune';
import Punerailwaystationcabs from './pages/Pune Railway Station Cab Service';
import Cheapcabsinpune from './pages/Cheap Cabs in Pune';
import Onlinecabbookingpune from './pages/Online Cab Booking Pune';
import Cabsinpune from './pages/Cabs in Pune';
import Innovacrystaonrentinpune from './pages/Innova Crysta On Rent in Pune';
import Ertigahireinpune from './pages/Ertiga Hire in Pune';
import Punetoshirdicabs from './pages/Pune to Shirdi Cab';
import Punetomumbaicabs from './pages/Pune to Mumbai Cab';
import Punetomumbaiairportcab from './pages/Pune to Mumbai Airport Cab';
import Punetomahabaleshwar from './pages/Pune to Mahabaleshwar Cab';
import Punetoshirditaxi from './pages/Pune to Shirdi Taxi';
import Taxiseerviceinpune from './pages/Taxi Service in Pune';
import Punetobhimashankarcab from './pages/Pune to Bhimashankar Cab';
import Punemumbaicabs from './pages/Pune Mumbai Cab';
import Punetoshirdicabcharge from './pages/Pune to Shirdi Cab Charges';
import Punetomumbaitaxi from './pages/Pune to Mumbai Taxi';
import Cabbookinginpune from './pages/Cab Booking in Pune';
import Punetogoacab from './pages/Pune to Goa Cab';
import Outstationcabpune from './pages/Outstation Cabs Pune';
import Punetokolhapurcab from './pages/Pune to Kolhapur Cab';
import Cheapestcabserviceinpune from './pages/Cheapest Cab Service in Pune';
import Punemumbaiairportdrop from './pages/Pune Mumbai Airport Drop';
import Punetoshirdicabservice from './pages/Pune to Shirdi Cab Service';
import Taxiinpune from './pages/Taxi in Pune';
import Innovaonrentinpune from './pages/Innova on Rent in Pune';
import Punetoaurangabadcabservice from './pages/Pune to Aurangabad Cab Service';
import Punetoshirdicabbooking from './pages/Pune to Shirdi Cab Booking';
import Punetoshirditaxidrop from './pages/Pune to Shirdi Taxi Drop';
import Bestcabserviceinpune from './pages/Best Cab Service in Pune';
import Punetoashtavinayakcab from './pages/Pune to Ashtavinayak Cab Service';
import Punetojyotilingadarshanpackages from './pages/Pune to Jyotirlinga Darshan Package';
import Punetoakkalkotcabservice from './pages/Pune to Akkalkot Cab Service';
import Punetogrishneshwarjyotilingacab from './pages/Pune to Grishneshwar Jyotirlinga Cab';
import Punetoalibagcab from './pages/Pune to Alibaug Cab Service';
import Punetojyotilingacabservice from './pages/Pune to Jyotiba Cab Service';
import Corporatecabservice from './pages/Corporate Cab Service in Pune';
import Corporatecabservicee from './pages/Corporate Cab Service in Pune';
import Punetobanglorecabservice from './pages/Pune to Bangalore Cab Service';
import Punetogujratcabservice from './pages/Pune to Gujarat Cab Service';
import Punetonagpurcabservic from './pages/Pune to Nagpur Cab Service';
import Punetoahmednagarcabservice from './pages/Pune to Ahmednagar Cab Service';
import Punetolaturcabservice from './pages/Pune to Latur Cab Service';
import Punetomumbaidarshancab from './pages/Pune to Mumbai Darshan Cab';
import Punetosataracab from './pages/Pune to Satara Cab Service';
import Punetosanglicabservice from './pages/Pune to Sangli Cab Service';
import Punetosolapurcabservice from './pages/Pune to Solapur Cab Service';
import Puneairportcabservice from './pages/Pune Airport Cab Service';
import Outstationcabserviceinpune from './pages/Outstation Cab Service in Pune';
import Punetorajsthancab from './pages/Pune to Rajasthan Cab';
import Punetoambhajinagarcab from './pages/Pune to Sambhajinagar Cab';
import Punetodhulecab from './pages/Pune to Dhule Cab';
import Punetojalnacab from './pages/Pune to Jalna Cab';
import Punetotelanganacab from './pages/Pune to Telangana Cab';
import Punetoindorecab from './pages/Pune to Indore Cab';
import Punetaxiservice from './pages/Pune Taxi Service';
import Puneonewaycabservice from './pages/Pune One Way Cab Service';
import Punetolocalandoutstationcabs from './pages/Pune Local and Outstation Cab';
import Punetojalgaoncab from './pages/Pune to Jalgaon Cab Service';
import Punetothanecab from './pages/Pune to Thane Cab';
import Punetopanvelcabs from './pages/Pune to Panvel Cabs';
import Punetonandedcabservice from './pages/Pune to Nanded Cab Service';
import Punetosuratcab from './pages/Pune to Surat Cab';
import Punetoahmedanagar from './pages/Pune to Ahmedabad Cab';
import Punetolgatpuritaxi from './pages/Pune to Igatpuri Taxi';
import Punetotamhinighatcab from './pages/Pune to Tamhini Ghat Cab';
import Punetotrimbkeshwarcab from './pages/Pune to Trimbakeshwar Cab Service';
import Punetoashtavinyak from './pages/Pune to Ashtavinayak Darshan Cab';
import Punetojejuricab from './pages/Pune to Jejuri Cab Service';
import Punetoaunshanagnath from './pages/Pune to Aundha Nagnath Cab';
import Punetokonkandarshancab from './pages/Pune to Konkan Darshan Cab';
import Cabserviceinpimprichichwad from './pages/Cab Service in Pimpri Chinchwad';
import Puneinnovacab from './pages/Pune Innova Cabs';
import Bestoutstationcabservice from './pages/Best Outstation Cab Service in Pune';
import Punetopanchganicabs from './pages/Pune to Panchgani Cabs';
import Hinjewadicabservice from './pages/Hinjewadi Cab Service';
import Navimumbaiinternatinal from './pages/Navi Mumbai International Airport Cabs';
import Cabserviceinkharadi from './pages/Cab Service in Kharadi';
import Cabserviceinwagholi from './pages/Cab Service in Wagholi';
import Cabserviceinmundhwa from './pages/Cab Service in Mundhwa';
import Casserviceinkalyani from './pages/Cab Service in Kalyani Nagar';
import Cabserviceinkothrud from './pages/Cab Service in Kothrud';
import Punetoahilyanagarcab from './pages/Pune to Ahilyanagar Cabs';
import Onewaycabpunetomumbai from './pages/One Way Cab Pune to Mumbai';
import Punetomumbaiinternatinal from './pages/Pune to Mumbai International Airport Cab';
import Punetaxiserviceinpune from './pages/Pune Taxi Services in Pune';
import Cabserviceinravetpune from './pages/Cab Service in Ravet Pune';
import Weddingcarrentalpune from './pages/Wedding Car Rental Pune';
import Ertigaonrentinpune from './pages/Ertiga On Rent in Pune';
import Ertigaonrentinpimpri from './pages/Ertiga on Rent in Pimpri Chinchwad';
import Punetomumbaioneway from './pages/Pune to Mumbai One Way Cab';
import Punemumbaicarhire from './pages/Pune Mumbai Car Hire';
import Punetomumbaitaxifare from './pages/Pune to Mumbai Taxi Fare';
import Punetomumbaionlinecab from './pages/Pune to Mumbai Online Cab Booking';
import Pimprichichwadtomumbailcab from './pages/Pimpri Chinchwad to Mumbai Cab';
import Banertomumbaicabs from './pages/Baner to Mumbai Cabs';
import Hinjewditomumbaicabs from './pages/Hinjewadi to Mumbai Cabs';
import Pimplesaudagartomumbai from './pages/Pimple Saudagar to Mumbai Cab Service';
import Wakadtomumbaicabs from './pages/Wakad to Mumbai Cabs';
import Hadapsartomumbaicabs from './pages/Hadapsar to Mumbai Cabs';
import Kalyaninagartomumbaitaxi from './pages/Kalyani Nagar to Mumbai Taxi';
import Kothrudtomumbaicabs from './pages/Kothrud to Mumbai Cabs';
import Koregaonparktomumbaicabss from './pages/Koregaon Park to Mumbai Cabs';
import Kharaditomumbaicabs from './pages/Kharadi to Mumbai Cabs';
import Shivajinagartomumbaicabs from './pages/Shivajinagar to Mumbai Cabs';
import Punetomumbaiertigacabs from './pages/Pune to Mumbai Ertiga Cab';
import Punetomumbaiinnovacrysta from './pages/Pune to Mumbai Innova Crysta Cab';
import Punetomumbaisedacab from './pages/Pune to Mumbai Sedan Cab';
import Kondhwatomumbaicabs from './pages/Kondhwa to Mumbai Cabs';
import Vimannagartomumbaii from './pages/Viman Nagar to Mumbai Cabs';
import Katrajtomumbaicabservice from './pages/Katraj to Mumbai Cab Service';
import Punestationtomumbai from './pages/Pune Station to Mumbai Cabs Service';
import Boatclubroadtomumbai from './pages/Boat Club Road to Mumbai Cabs';
import Vishrantwaditomumbaicabs from './pages/Vishrantwadi to Mumbai Cabs';
import Alanditomumbaicabs from './pages/Alandi to Mumbai Cabs Service';
import Wagholitomumbaicabs from './pages/Wagholi to Mumbai Cabs';
import Punetomumbairoundtrip from './pages/Pune to Mumbai Round Trip Cab Fare';
import Punetomumbaicabbooking from './pages/Pune to Mumbai Cab Booking';
import Bookcabfrompune from './pages/Book Cab from Pune to Mumbai';
import Punetonavimumbaiairport from './pages/Pune to Navi Mumbai Airport Cab';
import Punetonavimumbaicab from './pages/Pune to Navi Mumbai Cab';
import Punetonavimumbaiinnovacrysta from './pages/Pune to Navi Mumbai Innova Crysta';
import Punetomumbaiairportdrop from './pages/Pune to Mumbai Airport Drop Innova';
import Punetomilundcab from './pages/Pune Mulund Cab Service';
import Punetomumbaidarshanpackage from './pages/Pune to Mumbai Darshan Package';
import Punetodadarcab from './pages/Pune to Dadar Cab';
import Punetobandracab from './pages/Pune to Bandra Cab';
import Punetovasaiandvirarcab from './pages/Pune to Vasai & Virar Cab';
import Punetopowaicabs from './pages/Pune to Powai Cab';
import Punemumbaitaxiservice from './pages/Pune Mumbai Taxi Service';
import Punetomiraroadcab from './pages/Pune to Mira Road Cab';
import Punetomumbaiairportreturn from './pages/Pune to Mumbai Airport Return Cab';
import Punetoborivalicab from './pages/Pune to Borivali Cab';
import Punetokalyancab from './pages/Pune to Kalyan Cab';
import Taxifrompunetomumbai from './pages/Taxi From Pune to Mumbai Airport';
import Punetomumbaiairportinnovacab from './pages/Pune to Mumbai Airport Innova Crysta';
import Punetomumbaiairportertigacab from './pages/Pune to Mumbai Airport Ertiga Cab';
import Bestcabservicepunetomumbai from './pages/Best Cab Service Pune to Mumbai';
import Puneairporttomumbaiairportcab from './pages/Pune Airport to Mumbai Airport Cab';
import Rumioncabservicepune from './pages/Rumion Cab Service Pune';
import Packages from './pages/Packages';
import ContactButtons from './components/ContactButtons';

function App() {
  return (
    <Router>
      <ContactButtons />
      <ScrollToTop />
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about-us" element={<AboutOne />} />
        <Route path="/term-condition" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/contact-us" element={<ContactInfo />} />
        <Route path="/career" element={<Career />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/Online-Payment" element={<OnlinePayment />} />
        <Route path="/services" element={<Services />} />
        <Route path="/our-fleet" element={<OurFleets />} />
        <Route path="/OurNetwork" element={<OurNetwork />} />
        <Route path="/sedan-cab-service-pune" element={<Sedancabservicepune />} />


<Route path="/hyundai-xcent-cabs-in-pune" element={<Hyndaixcentcabinpune />} />
<Route path="/swift-dzire-on-rent-in-pune" element={<Swiftdzireonrentinpune />} />
<Route path="/hyundai-aura-cab-service-in-pune" element={<Hyundaiauracabservice />} />
<Route path="/pune-darshan-sedan-cab-booking" element={<Punedarshansedancabbooking />} />
<Route path="/pune-to-ayodhya-tour-package" element={<Punetoayodhyatourpackage />} />
<Route path="/pune-to-mahabaleshwar-sedan-cab" element={<Punetomahabaleshwarsedan />} />
<Route path="/pune-airport-cab-sedan-service" element={<Puneairportcabsedanservice />} />
<Route path="/pune-to-shirdi-sedan-cabs" element={<Punetoshirdisedan />} />
<Route path="/sedan-cab-booking-pune" element={<Sedancabbookingpune />} />
<Route path="/pune-hyundai-aura-cab" element={<Punehyundaiauracab />} />
<Route path="/pune-to-lonavala-sedan-cabs" element={<Punetolonavalasedancabs />} />
<Route path="/online-sedan-cab-booking-pune" element={<Onlinesedancabbooking />} />
<Route path="/pune-to-vidarbha-cab-service" element={<Punetovidharbhcabservice />} />
<Route path="/pune-to-hyderabad-cab" element={<Punetohyderabadcab />} />
<Route path="/pune-to-ujjain-cab" element={<Punetoujjaincab />} />
<Route path="/corporate-cab-service-pune" element={<Corporatecabservicepune />} />
<Route path="/pune-railway-station-cab-service" element={<Punerailwaystationcabs />} />
<Route path="/cheap-cabs-in-pune" element={<Cheapcabsinpune />} />
<Route path="/online-cab-booking-pune" element={<Onlinecabbookingpune />} />
<Route path="/cabs-in-pune" element={<Cabsinpune />} />
<Route path="/innova-crysta-on-rent-in-pune" element={<Innovacrystaonrentinpune />} />
<Route path="/ertiga-hire-in-pune" element={<Ertigahireinpune />} />
<Route path="/pune-to-shirdi-cab" element={<Punetoshirdicabs />} />
<Route path="/pune-to-mumbai-cab" element={<Punetomumbaicabs />} />
<Route path="/pune-to-mumbai-airport-cab" element={<Punetomumbaiairportcab />} />
<Route path="/pune-to-mahabaleshwar-cab" element={<Punetomahabaleshwar />} />
<Route path="/pune-to-shirdi-taxi" element={<Punetoshirditaxi />} />
<Route path="/taxi-service-in-pune" element={<Taxiseerviceinpune />} />
<Route path="/pune-to-bhimashankar-cab" element={<Punetobhimashankarcab />} />
<Route path="/pune-mumbai-cab" element={<Punemumbaicabs />} />
<Route path="/pune-to-shirdi-cab-charges" element={<Punetoshirdicabcharge />} />
<Route path="/pune-to-mumbai-taxi" element={<Punetomumbaitaxi />} />
<Route path="/cab-booking-in-pune" element={<Cabbookinginpune />} />
<Route path="/pune-to-goa-cab" element={<Punetogoacab />} />
<Route path="/outstation-cabs-pune" element={<Outstationcabpune />} />
<Route path="/pune-to-kolhapur-cab" element={<Punetokolhapurcab />} />
<Route path="/cheapest-cab-service-in-pune" element={<Cheapestcabserviceinpune />} />
<Route path="/pune-mumbai-airport-drop" element={<Punemumbaiairportdrop />} />
<Route path="/pune-to-shirdi-cab-service" element={<Punetoshirdicabservice />} />
<Route path="/taxi-in-pune" element={<Taxiinpune />} />
<Route path="/innova-on-rent-in-pune" element={<Innovaonrentinpune />} />
<Route path="/pune-to-aurangabad-cab-service" element={<Punetoaurangabadcabservice />} />
<Route path="/pune-to-shirdi-cab-booking" element={<Punetoshirdicabbooking />} />
<Route path="/pune-to-shirdi-taxi-drop" element={<Punetoshirditaxidrop />} />
<Route path="/best-cab-service-in-pune" element={<Bestcabserviceinpune />} />
<Route path="/pune-to-ashtavinayak-cab-service" element={<Punetoashtavinayakcab />} />
<Route path="/pune-to-jyotirlinga-darshan-package" element={<Punetojyotilingadarshanpackages />} />
<Route path="/pune-to-akkalkot-cab-service" element={<Punetoakkalkotcabservice />} />
<Route path="/pune-to-grishneshwar-jyotirlinga-cab" element={<Punetogrishneshwarjyotilingacab />} />
<Route path="/pune-to-alibaug-cab-service" element={<Punetoalibagcab />} />
<Route path="/pune-to-jyotiba-cab-service" element={<Punetojyotilingacabservice />} />
<Route path="/pune-to-bangalore-cab-service" element={<Punetobanglorecabservice />} />
<Route path="/pune-to-gujarat-cab-service" element={<Punetogujratcabservice />} />
<Route path="/pune-to-nagpur-cab-service" element={<Punetonagpurcabservic />} />
<Route path="/pune-to-ahmednagar-cab-service" element={<Punetoahmednagarcabservice />} />
<Route path="/pune-to-latur-cab-service" element={<Punetolaturcabservice />} />
<Route path="/pune-to-mumbai-darshan-cab" element={<Punetomumbaidarshancab />} />
<Route path="/pune-to-satara-cab-service" element={<Punetosataracab />} />
<Route path="/pune-to-sangli-cab-service" element={<Punetosanglicabservice />} />
<Route path="/pune-to-solapur-cab-service" element={<Punetosolapurcabservice />} />
<Route path="/pune-airport-cab-service" element={<Puneairportcabservice />} />
<Route path="/outstation-cab-service-in-pune" element={<Outstationcabserviceinpune />} />

<Route path="/pune-to-rajasthan-cab-service" element={<Punetorajsthancab />} />
<Route path="/pune-to-sambhajinagar-cab-service" element={<Punetoambhajinagarcab />} />
<Route path="/pune-to-dhule-cab-service" element={<Punetodhulecab />} />
<Route path="/pune-to-jalna-cab-service" element={<Punetojalnacab />} />
<Route path="/pune-to-telangana-cab" element={<Punetotelanganacab />} />
<Route path="/pune-to-indore-cab" element={<Punetoindorecab />} />
<Route path="/pune-taxi-service" element={<Punetaxiservice />} />
<Route path="/pune-one-way-cab-service" element={<Puneonewaycabservice />} />
<Route path="/pune-local-and-outstation-cab" element={<Punetolocalandoutstationcabs />} />
<Route path="/pune-to-jalgaon-cab-service" element={<Punetojalgaoncab />} />
<Route path="/pune-to-thane-cab" element={<Punetothanecab />} />
<Route path="/pune-to-panvel-cabs" element={<Punetopanvelcabs />} />
<Route path="/pune-to-nanded-cab-service" element={<Punetonandedcabservice />} />
<Route path="/pune-to-surat-cab" element={<Punetosuratcab />} />
<Route path="/pune-to-ahmedabad-cab" element={<Punetoahmedanagar />} />
<Route path="/pune-to-igatpuri-taxi" element={<Punetolgatpuritaxi />} />
<Route path="/pune-to-tamhini-ghat-cab" element={<Punetotamhinighatcab />} />
<Route path="/pune-to-trimbakeshwar-cab-service" element={<Punetotrimbkeshwarcab />} />
<Route path="/pune-to-ashtavinayak-darshan-cab" element={<Punetoashtavinyak />} />
<Route path="/pune-to-jejuri-cab-service" element={<Punetojejuricab />} />
<Route path="/pune-to-aundha-nagnath-cab" element={<Punetoaunshanagnath />} />
<Route path="/pune-to-konkan-darshan-cab" element={<Punetokonkandarshancab />} />
<Route path="/cab-service-in-pimpri-chinchwad" element={<Cabserviceinpimprichichwad />} />
<Route path="/pune-innova-cabs" element={<Puneinnovacab />} />
<Route path="/best-outstation-cab-service-in-pune" element={<Bestoutstationcabservice />} />
<Route path="/pune-to-panchgani-cabs" element={<Punetopanchganicabs />} />
<Route path="/hinjewadi-cab-service" element={<Hinjewadicabservice />} />
<Route path="/navi-mumbai-international-airport-cabs" element={<Navimumbaiinternatinal />} />
<Route path="/cab-service-in-kharadi" element={<Cabserviceinkharadi />} />
<Route path="/cab-service-in-wagholi" element={<Cabserviceinwagholi />} />
<Route path="/cab-service-in-mundhwa" element={<Cabserviceinmundhwa />} />
<Route path="/cab-service-in-kalyani-nagar" element={<Casserviceinkalyani />} />
<Route path="/cab-service-in-kothrud" element={<Cabserviceinkothrud />} />
<Route path="/pune-to-ahilyanagar-cabs" element={<Punetoahilyanagarcab />} />
<Route path="/one-way-cab-pune-to-mumbai" element={<Onewaycabpunetomumbai />} />
<Route path="/pune-to-mumbai-international-airport-cab" element={<Punetomumbaiinternatinal />} />
<Route path="/pune-taxi-services-in-pune" element={<Punetaxiserviceinpune />} />
<Route path="/cab-service-in-ravet-pune" element={<Cabserviceinravetpune />} />
<Route path="/wedding-car-rental-pune" element={<Weddingcarrentalpune />} />
<Route path="/ertiga-on-rent-in-pune" element={<Ertigaonrentinpune />} />
<Route path="/ertiga-on-rent-in-pimpri-chinchwad" element={<Ertigaonrentinpimpri />} />
<Route path="/pune-to-mumbai-one-way-cab" element={<Punetomumbaioneway />} />
<Route path="/pune-mumbai-car-hire" element={<Punemumbaicarhire />} />
<Route path="/pune-to-mumbai-taxi-fare" element={<Punetomumbaitaxifare />} />
<Route path="/pune-to-mumbai-online-cab-booking" element={<Punetomumbaionlinecab />} />
<Route path="/pimpri-chinchwad-to-mumbai-cab" element={<Pimprichichwadtomumbailcab />} />
<Route path="/baner-to-mumbai-cabs" element={<Banertomumbaicabs />} />
<Route path="/hinjewadi-to-mumbai-cabs" element={<Hinjewditomumbaicabs />} />
<Route path="/pimple-saudagar-to-mumbai-cab-service" element={<Pimplesaudagartomumbai />} />
<Route path="/wakad-to-mumbai-cabs" element={<Wakadtomumbaicabs />} />
<Route path="/hadapsar-to-mumbai-cabs" element={<Hadapsartomumbaicabs />} />
<Route path="/kalyani-nagar-to-mumbai-taxi" element={<Kalyaninagartomumbaitaxi />} />
<Route path="/koregaon-park-to-mumbai-cabs" element={<Koregaonparktomumbaicabss />} />
<Route path="/kothrud-to-mumbai-cabs" element={<Kothrudtomumbaicabs />} />


<Route path="/kharadi-to-mumbai-cabs" element={<Kharaditomumbaicabs />} />
<Route path="/shivajinagar-to-mumbai-cabs" element={<Shivajinagartomumbaicabs />} />
<Route path="/pune-to-mumbai-ertiga-cab" element={<Punetomumbaiertigacabs />} />
<Route path="/pune-to-mumbai-innova-crysta-cabs" element={<Punetomumbaiinnovacrysta />} />
<Route path="/pune-to-mumbai-sedan-cab" element={<Punetomumbaisedacab />} />
<Route path="/kondhwa-to-mumbai-cabs" element={<Kondhwatomumbaicabs />} />
<Route path="/viman-nagar-to-mumbai-cabs" element={<Vimannagartomumbaii />} />
<Route path="/katraj-to-mumbai-cab-service" element={<Katrajtomumbaicabservice />} />
<Route path="/pune-station-to-mumbai-cabs-service" element={<Punestationtomumbai />} />
<Route path="/boat-club-road-to-mumbai-cabs" element={<Boatclubroadtomumbai />} />
<Route path="/vishrantwadi-to-mumbai-cabs" element={<Vishrantwaditomumbaicabs />} />
<Route path="/alandi-to-mumbai-cabs-service" element={<Alanditomumbaicabs />} />
<Route path="/wagholi-to-mumbai-cabs" element={<Wagholitomumbaicabs />} />
<Route path="/pune-to-mumbai-round-trip-cab-fare" element={<Punetomumbairoundtrip />} />
<Route path="/pune-to-mumbai-cab-booking" element={<Punetomumbaicabbooking />} />
<Route path="/book-cab-from-pune-to-mumbai" element={<Bookcabfrompune />} />
<Route path="/pune-to-navi-mumbai-airport-cab" element={<Punetonavimumbaiairport />} />
<Route path="/pune-to-navi-mumbai-cab" element={<Punetonavimumbaicab />} />
<Route path="/pune-to-navi-mumbai-innova-crysta" element={<Punetonavimumbaiinnovacrysta />} />
<Route path="/pune-to-mumbai-airport-drop-innova" element={<Punetomumbaiairportdrop />} />
<Route path="/pune-mulund-cab-service" element={<Punetomilundcab />} />
<Route path="/pune-to-mumbai-darshan-package" element={<Punetomumbaidarshanpackage />} />
<Route path="/pune-to-dadar-cab" element={<Punetodadarcab />} />
<Route path="/pune-to-bandra-cab" element={<Punetobandracab />} />
<Route path="/pune-to-vasai-virar-cab" element={<Punetovasaiandvirarcab />} />
<Route path="/pune-to-powai-cab" element={<Punetopowaicabs />} />
<Route path="/pune-mumbai-taxi-service" element={<Punemumbaitaxiservice />} />
<Route path="/pune-to-mira-road-cab" element={<Punetomiraroadcab />} />
<Route path="/pune-to-mumbai-airport-return-cab" element={<Punetomumbaiairportreturn />} />
<Route path="/pune-to-borivali-cab" element={<Punetoborivalicab />} />
<Route path="/pune-to-kalyan-cab" element={<Punetokalyancab />} />
<Route path="/taxi-from-pune-to-mumbai-airport" element={<Taxifrompunetomumbai />} />
<Route path="/pune-to-mumbai-airport-innova-crysta" element={<Punetomumbaiairportinnovacab />} />
<Route path="/pune-to-mumbai-airport-ertiga-cab" element={<Punetomumbaiairportertigacab />} />
<Route path="/best-cab-service-pune-to-mumbai" element={<Bestcabservicepunetomumbai />} />
<Route path="/pune-airport-to-mumbai-airport-cab" element={<Puneairporttomumbaiairportcab />} />
<Route path="/rumion-cab-service-pune" element={<Rumioncabservicepune />} />
      </Routes>



      <Footer />
    </Router>
  );
}

export default App;
