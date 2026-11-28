import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Punetopanvelcabs() {




const cardData = {
  keyword: "Pune to Panvel Cabs",

  headingDescription:
    "Connect with Panvel and the rapidly developing destinations of Navi Mumbai through comfortable intercity transportation from Pune Taxi Service. Our Pune to Panvel Cabs are suitable for family visits, corporate meetings, airport transfers, residential journeys, and industrial appointments. Choose economical Swift Dzire, Hyundai Aura, spacious Ertiga, or premium Innova Crysta according to your travel needs. Arrange convenient transportation to Kharghar, Kamothe, Belapur, Nerul, Taloja, Uran, and surrounding locations. Explore affordable Pune to Panvel taxi fares, flexible one-way drops, round-trip cab packages, and easy online booking with doorstep pickups across Pune and Pimpri Chinchwad.",

  topPlaces: [
    {
      title: "Karnala Bird Sanctuary Panvel",
      description:
        "Discover the refreshing forest landscapes and diverse birdlife of Karnala Bird Sanctuary near Panvel. Pune Taxi Service offers customised transportation arrangements for nature enthusiasts, family outings, photography trips, and weekend excursions according to seasonal weather conditions and visitor regulations."
    },
    {
      title: "Karnala Fort Panvel",
      description:
        "Explore the historical heritage and scenic mountain surroundings of Karnala Fort with comfortable private cab transportation from Pune. Arrange suitable vehicles for trekking groups, adventure enthusiasts, and family excursions to the sanctuary entrance according to weather conditions and trekking accessibility."
    },
    {
      title: "Central Park Kharghar",
      description:
        "Enjoy peaceful recreational surroundings and landscaped gardens at Central Park in Kharghar. Arrange comfortable private cab transportation from Pune covering Kharghar, nearby residential destinations, family outings, and selected Navi Mumbai attractions with personalised sightseeing schedules and flexible return arrangements."
    },
    {
      title: "Pandavkada Waterfalls Kharghar",
      description:
        "Discover the scenic monsoon landscapes surrounding Pandavkada Waterfalls in Kharghar. Arrange customised private transportation from Pune to permitted nearby locations for nature excursions and photography, subject to seasonal weather conditions, official safety restrictions, and applicable visitor access regulations."
    },
    {
      title: "Shri Ballaleshwar Ganpati Temple Pali",
      description:
        "Seek divine blessings at Shri Ballaleshwar Ganpati Temple in Pali, one of Maharashtra's sacred Ashtavinayak temples. Arrange comfortable pilgrimage transportation from Pune covering Panvel, Pali, nearby religious destinations, and personalised family darshan journeys with flexible return schedules."
    },
    {
      title: "Shri Varadvinayak Ganpati Temple Mahad",
      description:
        "Experience a peaceful spiritual journey to Shri Varadvinayak Ganpati Temple near Khopoli. Pune Taxi Service supports customised family pilgrimage transportation covering Mahad, Panvel, and nearby Ashtavinayak destinations according to preferred temple visiting schedules and personalised travel requirements."
    },
    {
      title: "Navi Mumbai International Airport",
      description:
        "Simplify airport transportation from Pune to Navi Mumbai International Airport with suitable chauffeur-driven vehicles. Arrange comfortable sedan, Ertiga, or Innova Crysta transportation according to confirmed flight schedules, passenger count, luggage capacity, preferred departure timing, and applicable airport access arrangements."
    },
    {
      title: "Shri Balaji Temple Nerul",
      description:
        "Discover the spiritual atmosphere and traditional temple architecture of Shri Balaji Temple in Nerul. Arrange comfortable family cab transportation from Pune covering temple darshan, nearby religious attractions, Nerul residential destinations, and selected Navi Mumbai sightseeing locations with flexible travel schedules."
    },
    {
      title: "Uran Beach And Coastal Destinations",
      description:
        "Explore the peaceful coastal surroundings of Uran and nearby beach destinations with comfortable private cab transportation from Pune. Arrange suitable family vehicles for coastal outings, residential visits, and regional sightseeing according to road accessibility, seasonal conditions, and preferred travel duration."
    },
    {
      title: "Taloja MIDC And JNPA Nhava Sheva",
      description:
        "Simplify professional transportation from Pune to prominent industrial and logistics destinations near Panvel. Arrange suitable executive vehicles covering Taloja MIDC, Jawaharlal Nehru Port Authority, Nhava Sheva, manufacturing facilities, and logistics centres according to business schedules and applicable entry requirements."
    }
  ],

  services: [
    {
      name: "Pune to Panvel Cab",
      description:
        "Travel comfortably from Pune to Panvel with personalised private cab transportation for family visits, corporate meetings, and residential transfers. Choose suitable Swift Dzire, Ertiga, or Innova Crysta vehicles with convenient doorstep pickups and flexible one-way or round-trip rental packages."
    },
    {
      name: "Pune to Panvel Taxi",
      description:
        "Experience convenient intercity taxi transportation from Pune to Panvel with Pune Taxi Service. Arrange suitable chauffeur-driven vehicles for business appointments, educational journeys, family functions, and airport transfers with personalised departure schedules and convenient destination drop arrangements."
    },
    {
      name: "Cab from Pune to Panvel",
      description:
        "Begin your Panvel journey directly from your preferred pickup location across Pune and Pimpri Chinchwad. Arrange suitable private vehicles covering Old Panvel, New Panvel, Kamothe, Kharghar, and nearby destinations according to passenger requirements and preferred travel schedules."
    },
    {
      name: "Taxi from Pune to Panvel",
      description:
        "Choose comfortable chauffeur-driven taxi transportation from Pune to Panvel for personal and professional travel requirements. Arrange suitable economical sedan or spacious family vehicles according to passenger count, luggage capacity, destination address, and preferred one-way or return transportation arrangements."
    },
    {
      name: "Pune to Panvel Cab Service",
      description:
        "Discover customised Pune to Panvel cab service arrangements covering residential neighbourhoods, commercial destinations, industrial areas, and railway stations. Pune Taxi Service supports personalised transportation for family journeys, business appointments, airport transfers, and regional sightseeing with flexible rental packages."
    },
    {
      name: "Pune to Panvel Taxi Fare",
      description:
        "Plan your upcoming intercity journey budget with detailed Pune to Panvel taxi fare quotations. Compare suitable sedan, Ertiga, and Innova Crysta rental options according to journey distance, travel duration, expressway tolls, driver allowances, parking expenses, and applicable transportation charges."
    },
    {
      name: "Pune to Panvel One Way Cab",
      description:
        "Choose convenient single-direction cab transportation from Pune to Panvel without arranging unnecessary return travel. Arrange suitable private vehicles for residential transfers, family visits, business assignments, railway connections, and extended personal stays with personalised doorstep pickups and destination drops."
    },
    {
      name: "Pune to Panvel Round Trip Taxi",
      description:
        "Plan complete onward and return transportation between Pune and Panvel with customised round-trip taxi packages. Arrange suitable chauffeur-driven vehicles covering corporate meetings, family functions, industrial appointments, shopping destinations, and nearby sightseeing attractions with flexible waiting and return schedules."
    },
    {
      name: "Pune to Panvel Cab Booking",
      description:
        "Reserve suitable private cab transportation in advance for your upcoming Panvel journey with Pune Taxi Service. Share your pickup address, destination, travel dates, passenger count, and preferred vehicle category to discuss transportation availability and personalised intercity rental quotations."
    },
    {
      name: "Cheap Pune to Panvel Cab",
      description:
        "Explore economical Pune to Panvel cab rental arrangements for individual travellers, couples, and small families. Compare budget-friendly Swift Dzire, Hyundai Aura, and other sedan rental quotations according to passenger requirements, travel duration, luggage capacity, and applicable intercity transportation charges."
    },
    {
      name: "Best Pune to Panvel Taxi",
      description:
        "Choose suitable Pune to Panvel taxi transportation by considering vehicle condition, passenger comfort, driver credentials, rental transparency, and destination requirements. Pune Taxi Service supports personalised transportation enquiries for family journeys, corporate appointments, airport transfers, and convenient intercity travel."
    },
    {
      name: "Sedan Pune to Panvel Cab",
      description:
        "Discover economical sedan cab transportation from Pune to Panvel for individual passengers, couples, and small families. Choose suitable Swift Dzire, Hyundai Aura, or Toyota Etios vehicles for business meetings, railway station transfers, family visits, and comfortable highway journeys."
    },
    {
      name: "SUV Pune to Panvel Taxi",
      description:
        "Arrange spacious SUV or MPV taxi transportation from Pune to Panvel for comfortable family journeys and corporate travel. Explore suitable vehicle categories according to passenger seating requirements, luggage capacity, highway travel comfort, preferred destinations, and personalised intercity rental quotations."
    },
    {
      name: "Innova Pune to Panvel Cab",
      description:
        "Experience spacious Toyota Innova transportation from Pune to Panvel for family functions, executive meetings, and comfortable intercity journeys. Arrange suitable chauffeur-driven vehicles with convenient doorstep pickups, luggage accommodation, flexible departure schedules, and personalised destination drops across Panvel and Navi Mumbai."
    },
    {
      name: "Fast Route Cab Pune Panvel",
      description:
        "Plan convenient cab transportation between Pune and Panvel using suitable highway routes, including the Mumbai Pune Expressway. Arrange private vehicles according to prevailing traffic conditions, preferred departure timing, passenger requirements, applicable toll charges, and personalised destination drop arrangements."
    },
    {
      name: "Panvel to Pune Cab",
      description:
        "Travel conveniently from Panvel to Pune with customised private cab transportation for family visits, corporate appointments, educational journeys, and airport transfers. Arrange suitable vehicles covering Pune city, Hinjewadi, Pimpri Chinchwad, and nearby destinations with flexible departure schedules."
    },
    {
      name: "Pune to Panvel Cab",
      description:
        "Make your upcoming Panvel road journey comfortable with personalised transportation from Pune Taxi Service. Arrange suitable economical sedan or spacious family vehicles covering New Panvel, Old Panvel, Kalamboli, Kamothe, and nearby residential destinations according to your travel requirements."
    },
    {
      name: "Cab from Panvel to Pune",
      description:
        "Begin your Pune journey directly from your preferred pickup location across Panvel and nearby Navi Mumbai areas. Arrange suitable chauffeur-driven vehicles for residential transfers, business meetings, family functions, educational visits, and onward airport connections with personalised destination drops."
    },
    {
      name: "Panvel to Pune Cab Charges",
      description:
        "Understand applicable Panvel to Pune cab rental charges before confirming your upcoming journey. Request personalised quotations covering vehicle category, billable kilometres, travel duration, expressway tolls, driver allowances, parking expenses, and selected one-way or round-trip transportation requirements."
    },
    {
      name: "Pune to Panvel Cab Price",
      description:
        "Compare Pune to Panvel cab prices according to your preferred vehicle category, passenger requirements, and travel schedule. Pune Taxi Service supports customised rental enquiries for economical sedan, spacious Ertiga, and premium Innova Crysta transportation with applicable charges explained before booking."
    },
    {
      name: "Pune to Panvel Taxi",
      description:
        "Enjoy comfortable private taxi transportation from Pune to Panvel for everyday intercity travel and special occasions. Arrange suitable vehicles for family gatherings, professional appointments, residential visits, shopping trips, and convenient onward transportation across Navi Mumbai according to your itinerary."
    },
    {
      name: "Pune to Navi Mumbai Cab",
      description:
        "Discover comfortable intercity cab transportation from Pune to Navi Mumbai for personal and professional journeys. Arrange suitable private vehicles covering Vashi, Sanpada, Nerul, Belapur, Kharghar, Airoli, and surrounding destinations with flexible one-way or round-trip rental arrangements."
    },
    {
      name: "Pune to Mira Road Taxi",
      description:
        "Travel comfortably from Pune to Mira Road with personalised chauffeur-driven taxi transportation. Arrange suitable economical sedan or spacious family vehicles for residential visits, corporate appointments, family functions, and business journeys covering Mira Road, Bhayandar, and nearby destinations."
    },
    {
      name: "Pune to Borivali Cab",
      description:
        "Arrange convenient private cab transportation from Pune to Borivali for family visits, business appointments, railway station transfers, and residential journeys. Choose suitable chauffeur-driven vehicles covering Borivali East, Borivali West, nearby commercial destinations, and surrounding residential neighbourhoods with flexible rental packages."
    },
    {
      name: "Pune to Andheri Taxi",
      description:
        "Simplify your journey from Pune to Andheri with comfortable private taxi transportation for corporate meetings, airport connections, family visits, and professional appointments. Arrange suitable vehicles covering Andheri East, Andheri West, MIDC, Marol, and nearby destinations according to travel requirements."
    },
    {
      name: "Pune to Vasai Cab",
      description:
        "Discover convenient private cab transportation from Pune to Vasai for family functions, business appointments, residential transfers, and coastal sightseeing. Arrange suitable sedan, Ertiga, or Innova Crysta vehicles covering Vasai East, Vasai West, industrial destinations, and nearby locations."
    },
    {
      name: "Pune to Bhiwandi Taxi",
      description:
        "Simplify professional and personal transportation from Pune to Bhiwandi with customised private taxi arrangements. Arrange suitable executive or family vehicles covering logistics parks, textile businesses, warehouses, industrial destinations, residential neighbourhoods, and supplier meetings according to preferred travel schedules."
    },
    {
      name: "Pune to Palghar Cab",
      description:
        "Experience comfortable outstation cab transportation from Pune to Palghar for family visits, industrial appointments, educational journeys, and coastal holidays. Arrange suitable chauffeur-driven vehicles covering Palghar city, Boisar, nearby industrial areas, and selected tourist destinations with flexible rental packages."
    },
    {
      name: "Pune to Mumbai Airport Taxi",
      description:
        "Reach Chhatrapati Shivaji Maharaj International Airport with comfortable private taxi transportation from Pune. Arrange suitable Swift Dzire, Ertiga, or Innova Crysta vehicles according to confirmed flight departure schedules, passenger count, luggage requirements, preferred pickup timing, and required airport terminal."
    },
    {
      name: "Pune to Panvel Cab",
      description:
        "Connect Pune with Panvel's prominent residential, commercial, and transportation destinations through customised private cab arrangements. Choose suitable vehicles for railway station transfers, airport connections, family visits, corporate appointments, and extended regional journeys with personalised pickup schedules and flexible rental packages."
    },
    {
      name: "Pune to Panvel Cab Service",
      description:
        "Experience flexible intercity cab transportation from Pune to Panvel for individual passengers, families, and business travellers. Arrange suitable economical sedan or premium family vehicles covering Panvel, Kalamboli, Kharghar, Taloja, and nearby destinations with convenient doorstep pickups and personalised travel packages."
    },
    {
      name: "Pune to Panvel Taxi Service",
      description:
        "Discover comfortable chauffeur-driven taxi service from Pune to Panvel for business meetings, residential visits, railway station transfers, and family functions. Arrange suitable private vehicles covering prominent Panvel neighbourhoods, commercial destinations, industrial areas, and surrounding locations according to preferred travel schedules."
    },
    {
      name: "Pune to Panvel Cab Booking",
      description:
        "Simplify your intercity journey through convenient online Pune to Panvel cab booking enquiries. Discuss your preferred vehicle, pickup location, travel date, passenger count, luggage requirements, and destination address with Pune Taxi Service to receive personalised transportation quotations."
    },
    {
      name: "Best Pune to Panvel Cab",
      description:
        "Find suitable private cab transportation for your Pune to Panvel journey by comparing vehicle categories, rental quotations, passenger comfort, and driver credentials. Arrange customised transportation for family visits, corporate meetings, airport transfers, and residential journeys according to your requirements."
    },
    {
      name: "One Way Pune to Panvel Cab",
      description:
        "Enjoy convenient single-direction transportation from Pune to Panvel for residential transfers, family functions, corporate assignments, and onward travel connections. Choose suitable chauffeur-driven vehicles with personalised doorstep pickups and convenient destination drops without arranging unnecessary return transportation."
    },
    {
      name: "Round Trip Pune to Panvel Taxi",
      description:
        "Organise your complete Pune to Panvel journey with flexible round-trip taxi rental arrangements. Arrange suitable private vehicles for multiple business appointments, family functions, shopping trips, and nearby sightseeing with customised waiting schedules and convenient return transportation to Pune."
    },
    {
      name: "Cheap Pune to Panvel Cab",
      description:
        "Plan budget-friendly intercity transportation from Pune to Panvel with suitable economical cab rental options. Compare sedan rental quotations according to journey distance, passenger count, travel dates, luggage requirements, expressway tolls, and applicable one-way or round-trip transportation conditions."
    },
    {
      name: "24x7 Pune to Panvel Cab Service",
      description:
        "Arrange Pune to Panvel cab transportation around your preferred departure timing, including early-morning and late-night journeys. Discuss driver availability, suitable vehicle arrangements, applicable night travel charges, pickup schedules, and destination requirements before confirming your intercity transportation booking."
    },
    {
      name: "Outstation Cab Pune to Panvel",
      description:
        "Discover comfortable outstation cab transportation from Pune to Panvel with customised travel arrangements for families and business passengers. Choose suitable sedan, Ertiga, Kia Carens, or Innova Crysta vehicles with flexible rental duration, convenient doorstep pickups, and personalised return schedules."
    },
    {
      name: "Pune to Navi Mumbai Cab",
      description:
        "Make your upcoming Navi Mumbai journey convenient with personalised private cab transportation from Pune Taxi Service. Arrange suitable vehicles covering corporate offices, residential societies, industrial destinations, shopping centres, and airport connections across Navi Mumbai with customised one-way or round-trip rental packages."
    },
    {
      name: "Pune to Kharghar Taxi",
      description:
        "Experience comfortable private taxi transportation from Pune to Kharghar for educational visits, family functions, residential transfers, and business appointments. Arrange suitable chauffeur-driven vehicles covering Kharghar sectors, Central Park, nearby commercial destinations, and surrounding Navi Mumbai locations with personalised rental packages."
    },
    {
      name: "Pune to Kamothe Cab",
      description:
        "Arrange convenient private cab transportation from Pune to Kamothe for family visits, medical appointments, residential transfers, and professional journeys. Choose suitable economical sedan or spacious family vehicles covering Kamothe sectors, nearby residential societies, and surrounding Panvel destinations according to travel requirements."
    },
    {
      name: "Pune to Belapur Taxi",
      description:
        "Simplify professional transportation from Pune to CBD Belapur with customised private taxi arrangements. Arrange suitable executive or family vehicles for corporate meetings, government office appointments, commercial visits, residential transfers, and railway station connections with personalised departure schedules and rental quotations."
    },
    {
      name: "Pune to Nerul Cab",
      description:
        "Discover comfortable private cab transportation from Pune to Nerul for family visits, educational journeys, medical appointments, and religious tours. Arrange suitable vehicles covering Nerul East, Nerul West, Shri Balaji Temple, residential destinations, and nearby commercial areas with flexible travel arrangements."
    },
    {
      name: "Pune to Taloja Taxi",
      description:
        "Simplify industrial and residential transportation from Pune to Taloja with personalised chauffeur-driven taxi arrangements. Choose suitable vehicles for Taloja MIDC manufacturing facility visits, supplier meetings, industrial inspections, residential transfers, and business appointments according to preferred travel schedules."
    },
    {
      name: "Pune to Mumbai Airport Cab",
      description:
        "Arrange convenient private airport transportation from Pune to Mumbai International Airport for domestic and international flight connections. Choose suitable sedan, Ertiga, or Innova Crysta vehicles according to confirmed flight schedules, passenger requirements, luggage capacity, preferred pickup locations, and airport terminals."
    },
    {
      name: "Pune to Uran Taxi",
      description:
        "Travel comfortably from Pune to Uran with customised private taxi transportation for family visits, coastal outings, logistics appointments, and professional journeys. Arrange suitable chauffeur-driven vehicles covering Uran, Nhava Sheva, nearby port destinations, residential neighbourhoods, and surrounding locations according to travel requirements."
    }
  ],

  tableData: [
    ["Pune to Panvel Cab"],
    ["Pune to Panvel Taxi"],
    ["Cab from Pune to Panvel"],
    ["Taxi from Pune to Panvel"],
    ["Pune to Panvel Cab Service"],
    ["Pune to Panvel Taxi Fare"],
    ["Pune to Panvel One Way Cab"],
    ["Pune to Panvel Round Trip Taxi"],
    ["Pune to Panvel Cab Booking"],
    ["Cheap Pune to Panvel Cab"],
    ["Best Pune to Panvel Taxi"],
    ["Sedan Pune to Panvel Cab"],
    ["SUV Pune to Panvel Taxi"],
    ["Innova Pune to Panvel Cab"],
    ["Fast Route Cab Pune Panvel"],
    ["Panvel to Pune Cab"],
    ["Pune to Panvel Cab"],
    ["Cab from Panvel to Pune"],
    ["Panvel to Pune Cab Charges"],
    ["Pune to Panvel Cab Price"],
    ["Pune to Panvel Taxi"],
    ["Pune to Navi Mumbai Cab"],
    ["Pune to Mira Road Taxi"],
    ["Pune to Borivali Cab"],
    ["Pune to Andheri Taxi"],
    ["Pune to Vasai Cab"],
    ["Pune to Bhiwandi Taxi"],
    ["Pune to Palghar Cab"],
    ["Pune to Mumbai Airport Taxi"],
    ["Pune to Panvel Cab"],
    ["Pune to Panvel Cab Service"],
    ["Pune to Panvel Taxi Service"],
    ["Pune to Panvel Cab Booking"],
    ["Best Pune to Panvel Cab"],
    ["One Way Pune to Panvel Cab"],
    ["Round Trip Pune to Panvel Taxi"],
    ["Cheap Pune to Panvel Cab"],
    ["24x7 Pune to Panvel Cab Service"],
    ["Outstation Cab Pune to Panvel"],
    ["Pune to Navi Mumbai Cab"],
    ["Pune to Kharghar Taxi"],
    ["Pune to Kamothe Cab"],
    ["Pune to Belapur Taxi"],
    ["Pune to Nerul Cab"],
    ["Pune to Taloja Taxi"],
    ["Pune to Mumbai Airport Cab"],
    ["Pune to Uran Taxi"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable Pune To Panvel And Panvel To Pune Cab Service",
      WhyChoosedescription:
        "Enjoy convenient intercity transportation with Pune Taxi Service for family visits, corporate meetings, and residential transfers. Arrange suitable chauffeur-driven vehicles for onward and return journeys between Pune and Panvel with personalised doorstep pickups and flexible departure schedules."
    },
    {
      WhyChooseheading: "Affordable Pune To Panvel Taxi Fare And Transparent Cab Charges",
      WhyChoosedescription:
        "Plan your intercity journey budget with detailed cab rental quotations according to vehicle category, journey distance, and travel duration. Compare applicable expressway tolls, driver allowances, parking expenses, and additional transportation charges before confirming your preferred cab booking."
    },
    {
      WhyChooseheading: "Comfortable Sedan Ertiga And Innova Crysta Rentals For Panvel",
      WhyChoosedescription:
        "Choose economical Swift Dzire, comfortable Hyundai Aura, spacious Ertiga, Kia Carens, or premium Innova Crysta for your Panvel journey. Arrange suitable private vehicles according to passenger seating requirements, luggage capacity, highway travel comfort, and preferred rental budget."
    },
    {
      WhyChooseheading: "Flexible Pune To Panvel One Way And Round Trip Taxi Packages",
      WhyChoosedescription:
        "Select convenient one-way cab drops or complete round-trip transportation according to your travel requirements. Arrange suitable vehicles for family functions, residential transfers, corporate meetings, railway connections, and extended personal stays with customised waiting arrangements and flexible return schedules."
    },
    {
      WhyChooseheading: "Dedicated Cab Transportation Across Panvel And Navi Mumbai",
      WhyChoosedescription:
        "Reach your preferred Navi Mumbai destination with personalised private cab transportation covering Panvel, Kharghar, Kamothe, Belapur, Nerul, Taloja, Kalamboli, and Uran. Arrange convenient doorstep pickups and destination drops according to residential, commercial, and personal travel requirements."
    },
    {
      WhyChooseheading: "Professional Corporate Cab Service For Taloja MIDC And Nhava Sheva",
      WhyChoosedescription:
        "Simplify professional transportation to Panvel's industrial and logistics destinations with customised corporate cab arrangements. Choose suitable executive vehicles for Taloja MIDC appointments, port-related business visits, supplier meetings, manufacturing facility inspections, and delegate transfers according to organisational schedules."
    },
    {
      WhyChooseheading: "Convenient Mumbai And Navi Mumbai Airport Cab Transportation",
      WhyChoosedescription:
        "Arrange comfortable airport transfers from Pune to Mumbai International Airport and Navi Mumbai International Airport with suitable private vehicles. Plan transportation according to confirmed flight schedules, passenger count, luggage requirements, preferred pickup timing, and applicable airport access arrangements."
    },
    {
      WhyChooseheading: "Easy Online Pune To Panvel Cab Booking With Doorstep Pickup",
      WhyChoosedescription:
        "Organise your upcoming Panvel journey through convenient online cab booking enquiries with Pune Taxi Service. Share your pickup address, destination, travel dates, passenger count, preferred departure timing, and vehicle category to discuss transportation availability and personalised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "How can I book Pune to Panvel Cabs with Pune Taxi Service?",
    answer: "Connecting Pune with the rapidly developing residential and commercial areas of Navi Mumbai, Panvel is a popular destination for business professionals, families, and frequent travellers. Pune Taxi Service helps passengers explore convenient private cab rental arrangements. Share your boarding address, destination, journey date, passenger count, and vehicle preferences to discuss suitable transportation options, flexible departure timings, and estimated rental charges."
  },
  {
    question: "What are the charges for Pune to Panvel Cabs?",
    answer: "Pune to Panvel cab rental charges vary according to the selected vehicle model, travelling distance, booking duration, and type of journey. Customers can enquire about economical sedan rentals, spacious SUVs, one-way transfers, and same-day round-trip packages. Pune Taxi Service can discuss personalised fare quotations, Mumbai Pune Expressway tolls, parking expenses, driver allowances, waiting charges, and applicable rental conditions before confirming the reservation."
  },
  {
    question: "What is the distance and travel time from Pune to Panvel by cab?",
    answer: "Panvel is approximately 115 to 130 kilometres from Pune by road, with an estimated travelling duration of two and a half to three and a half hours. The preferred highway route generally passes through the Mumbai Pune Expressway, Lonavala, Khandala, and Khopoli. Actual journey duration may vary depending on the boarding location, destination area, expressway traffic, weather conditions, and refreshment breaks."
  },
  {
    question: "Which vehicles are available for Pune to Panvel Cab Booking?",
    answer: "Passengers looking for economical transportation can enquire about Swift Dzire, Hyundai Aura, Honda Amaze, Hyundai Xcent, and Maruti Suzuki Ciaz rentals. Families requiring additional seating capacity and luggage space may consider Maruti Suzuki Ertiga, Toyota Rumion, Kia Carens, and Innova Crysta. Pune Taxi Service can also discuss Tempo Traveller and Force Urbania rentals for corporate groups, wedding guests, and larger families, subject to availability."
  },
  {
    question: "Can I book a one-way cab from Pune to Panvel?",
    answer: "One-way cab rentals are convenient for passengers travelling to Panvel for residential relocation, employment, railway connections, educational commitments, and family visits. Popular drop locations include Old Panvel, New Panvel, Kamothe, Kalamboli, Khandeshwar, Karanjade, and Panvel Railway Station. Pune Taxi Service can discuss direct destination transfers, convenient doorstep pickups, flexible departure schedules, luggage accommodation, and estimated one-way transportation charges."
  },
  {
    question: "Can I book Pune to Panvel Cabs for Navi Mumbai Airport transfers?",
    answer: "Passengers planning air travel through Navi Mumbai International Airport can enquire about dedicated cab transfers from Pune to the airport area near Panvel and Ulwe. Transportation arrangements can be discussed according to flight schedules, passenger count, luggage requirements, and terminal access. Pune Taxi Service can discuss suitable sedan and SUV rentals, advance booking arrangements, convenient departure timings, and estimated airport transfer charges."
  },
  {
    question: "Is Pune to Panvel Cab Service suitable for corporate and industrial travel?",
    answer: "Panvel provides convenient connectivity to several industrial estates, logistics hubs, commercial establishments, and business centres across Navi Mumbai. Corporate professionals can enquire about dedicated transportation to Taloja MIDC, Patalganga MIDC, Kalamboli Steel Market, Rasayani, and logistics facilities near JNPT. Pune Taxi Service can discuss executive vehicle rentals, factory visits, supplier meetings, multiple industrial destination stops, and estimated corporate transportation expenses."
  },
  {
    question: "Which tourist attractions can I explore with Pune to Panvel Cabs?",
    answer: "Travellers visiting Panvel can explore natural attractions, historical landmarks, and religious destinations such as Karnala Bird Sanctuary, Karnala Fort, Gadeshwar Dam, and Ballaleshwar Ganpati Temple in Pali. Extended weekend itineraries may include Matheran, Prabalgad Fort, and nearby coastal destinations. Pune Taxi Service can discuss customised sightseeing routes, suitable vehicle rentals, additional destination stops, convenient travel schedules, and estimated transportation expenses."
  },
  {
    question: "Which pickup locations are covered by Pune to Panvel Cab Service?",
    answer: "Panvel cab pickup enquiries can cover Kothrud, Warje, Bavdhan, Pashan, Sus, Baner, Balewadi, Mahalunge, Hinjawadi, Wakad, Punawale, Tathawade, Ravet, Kiwale, Mamurdi, Akurdi, Nigdi, Pimpri, Chinchwad, and Talegaon Dabhade. Customers can also discuss convenient pickups from Pune Airport, Pune Railway Station, hotels, corporate offices, hospitals, educational institutions, and residential societies by providing their exact boarding address."
  },
  {
    question: "Why should I choose Pune Taxi Service for Pune to Panvel Cab Booking?",
    answer: "Private cab transportation offers flexibility for reaching Panvel's residential neighbourhoods, railway stations, industrial estates, airport areas, and nearby Navi Mumbai destinations according to your preferred schedule. Pune Taxi Service helps customers explore economical sedan rentals, comfortable SUVs, one-way transfers, same-day round trips, and customised sightseeing packages. Passengers can discuss convenient doorstep pickups, expressway travel arrangements, luggage requirements, flexible departure timings, and estimated fare quotations before confirming their booking."
  }
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Swapnil Rane",
    feedback: "I needed Pune to Panvel Cabs for industrial meetings at Taloja MIDC, Kalamboli, and Patalganga MIDC. Pune Taxi Service provided detailed information about Hyundai Aura rental options, convenient pickup arrangements from Wakad, expressway travel routes, multiple business destination stops, and estimated same-day round-trip charges. Their professional communication helped me organise my corporate journey according to my meeting schedules and transportation requirements.",
    rating: 5
  },
  {
    id: 2,
    name: "Mrs. Anagha Mhatre",
    feedback: "Our family was planning to visit relatives in New Panvel and explore Karnala Bird Sanctuary, Gadeshwar Dam, and nearby sightseeing destinations. Pune Taxi Service explained suitable Maruti Suzuki Ertiga rental options, personalised travel itineraries, convenient doorstep pickup arrangements, luggage accommodation, and estimated round-trip transportation expenses. Their helpful guidance made it easier to prepare our family journey according to our preferred destinations, passenger comfort requirements, and travel budget.",
    rating: 5
  }
];

































  const Images = [
    {
      place: "/images/keyword/1.jpg",
      text: "Sedan Cab Service Pune",
      link: "sedan-cab-service-pune",
    },
    {
      place: "/images/keyword/2.jpg",
      text: "Hyundai Xcent Cabs in Pune",
      link: "hyundai-xcent-cabs-in-pune",
    },
    {
      place: "/images/keyword/3.jpg",
      text: "Swift Dzire on Rent in Pune",
      link: "swift-dzire-on-rent-in-pune",
    },
    {
      place: "/images/keyword/4.jpg",
      text: "Hyundai Aura Cab Service in Pune",
      link: "hyundai-aura-cab-service-in-pune",
    },
    {
      place: "/images/keyword/5.jpg",
      text: "Pune Darshan Sedan Cab Booking",
      link: "pune-darshan-sedan-cab-booking",
    },
    {
      place: "/images/keyword/6.jpg",
      text: "Pune to Ayodhya Tour Package",
      link: "pune-to-ayodhya-tour-package",
    },
    {
      place: "/images/keyword/7.jpg",
      text: "Pune to Mahabaleshwar Sedan Cab",
      link: "pune-to-mahabaleshwar-sedan-cab",
    },
    {
      place: "/images/keyword/8.jpg",
      text: "Pune Airport Cab Sedan Service",
      link: "pune-airport-cab-sedan-service",
    },
    {
      place: "/images/keyword/9.jpg",
      text: "Pune to Shirdi Sedan Cabs",
      link: "pune-to-shirdi-sedan-cabs",
    },
    {
      place: "/images/keyword/10.jpg",
      text: "Sedan Cab Booking Pune",
      link: "sedan-cab-booking-pune",
    },
    {
      place: "/images/keyword/11.jpg",
      text: "Pune Hyundai Aura Cab",
      link: "pune-hyundai-aura-cab",
    },
    {
      place: "/images/keyword/12.jpg",
      text: "Pune to Lonavala Sedan Cabs",
      link: "pune-to-lonavala-sedan-cabs",
    },
    {
      place: "/images/keyword/13.jpg",
      text: "Online Sedan Cab Booking Pune",
      link: "online-sedan-cab-booking-pune",
    },
    {
      place: "/images/keyword/14.jpg",
      text: "Pune to Vidarbha Cab Service",
      link: "pune-to-vidarbha-cab-service",
    },
    {
      place: "/images/keyword/15.jpg",
      text: "Pune to Hyderabad Cab",
      link: "pune-to-hyderabad-cab",
    },
    {
      place: "/images/keyword/16.jpg",
      text: "Pune to Ujjain Cab",
      link: "pune-to-ujjain-cab",
    },
    {
      place: "/images/keyword/17.jpg",
      text: "Corporate Cab Service Pune",
      link: "corporate-cab-service-pune",
    },
    {
      place: "/images/keyword/18.jpg",
      text: "Pune Railway Station Cab Service",
      link: "pune-railway-station-cab-service",
    },
    {
      place: "/images/keyword/19.jpg",
      text: "Cheap Cabs in Pune",
      link: "cheap-cabs-in-pune",
    },
    {
      place: "/images/keyword/20.jpg",
      text: "Online Cab Booking Pune",
      link: "online-cab-booking-pune",
    },
    {
      place: "/images/keyword/21.jpg",
      text: "Cabs in Pune",
      link: "cabs-in-pune",
    },
    {
      place: "/images/keyword/22.jpg",
      text: "Innova Crysta On Rent in Pune",
      link: "innova-crysta-on-rent-in-pune",
    },
    {
      place: "/images/keyword/23.jpg",
      text: "Ertiga Hire in Pune",
      link: "ertiga-hire-in-pune",
    },
    {
      place: "/images/keyword/24.jpg",
      text: "Pune to Shirdi Cab",
      link: "pune-to-shirdi-cab",
    },
    {
      place: "/images/keyword/25.jpg",
      text: "Pune to Mumbai Cab",
      link: "pune-to-mumbai-cab",
    },
  ];











const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Pune to Panvel Cabs",
  "image": "https://www.punetaxiservices.com/assets/images/pune-to-panvel-cab.webp",
  "description": "Planning a convenient journey from Pune to Panvel? Pune Taxi Service offers Pune to Panvel Cabs for business travel, family visits, airport transfers, industrial transportation and personal journeys. Customers searching for Pune to Panvel Taxi can arrange private chauffeur-driven transportation with flexible pickup schedules and convenient destination drops. Our Pune to Panvel Cab Service provides vehicle options including Swift Dzire, Hyundai Aura, Hyundai Xcent, Ertiga, Kia Carens, Toyota Rumion and Innova Crysta according to availability, passenger count and luggage requirements. A Cab from Pune to Panvel accommodates one-way transfers, round trips and customized outstation journeys. Customers requiring a Taxi from Pune to Panvel can organize their departure according to preferred travel timings and pickup locations. Pune to Panvel One Way Cab is suitable for direct destination drops, while Pune to Panvel Round Trip Taxi offers flexibility for return journeys, family visits and business appointments. Advance Pune to Panvel Cab Booking helps passengers select their preferred vehicle and travel schedule. Travellers searching for Cheap Pune to Panvel Cab can compare economical sedan, MPV and SUV options according to their budget. Business travellers can arrange transportation to Panvel industrial areas, Taloja MIDC, New Panvel, Old Panvel, Kalamboli, Kharghar, Kamothe and surrounding commercial locations. Airport transfer services accommodate transportation between Pune and Navi Mumbai International Airport, as well as Mumbai International Airport. Customers can arrange pickups and drops at Panvel Railway Station, Khandeshwar Railway Station, Orion Mall, Karnala Fort and nearby destinations. Pune to Panvel Innova Crysta Cab provides spacious seating and additional luggage capacity for family travel, while Ertiga and sedan taxis accommodate smaller groups. Customized journeys can also include visits to Alibaug, Uran, Karjat, Khopoli, Matheran and other nearby destinations. Advance reservations accommodate corporate transportation, industrial visits, hotel transfers, weddings and family functions. Pickup arrangements can be made from Pune Airport, Pune Railway Station, Hinjawadi, Wakad, Baner, Balewadi, Kharadi, Hadapsar, Viman Nagar and Kothrud. Pimpri Chinchwad to Panvel Cab Service accommodates passengers travelling from Nigdi, Ravet, Akurdi, Bhosari, Moshi and surrounding PCMC locations. Customers interested in Pune to Panvel Cab Fare, Pune to Panvel Taxi Charges or Pune to Panvel Innova Crysta Cab Price can share their travel dates, pickup address, destination, passenger count and preferred vehicle to receive a customized quotation. Final rental charges depend on vehicle selection, travel distance, trip duration, tolls, parking and applicable driver charges.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Taxi Service"
  },
  // Development placeholders: replace with verified customer ratings.
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "28947"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punetaxiservices.com/pune-to-panvel-cab"
  }
};




  return (
    <div>

<Helmet>
  <title>Pune to Panvel Cabs | Pune to Panvel One Way Taxi Service | +91 9552525757</title>

  <meta
    name="description"
    content="Book Pune to Panvel Cabs with Pune Taxi Service. Affordable one-way and round-trip taxis with sedan, Ertiga and Innova Crysta for comfortable travel."
  />

  <meta
    name="keywords"
    content="Pune to Panvel Cabs, Pune to Panvel Cab, Pune to Panvel Taxi, Cab from Pune to Panvel, Taxi from Pune to Panvel, Pune to Panvel Cab Service, Pune to Panvel Taxi Fare, Pune to Panvel One Way Cab, Pune to Panvel Round Trip Taxi, Pune to Panvel Cab Booking, Cheap Pune to Panvel Cab, Pune to Panvel Taxi Service, Pune to Panvel Taxi Booking, Pune to Panvel Car Rental, Pune to Panvel Car Hire, Pune to Panvel Car Rental with Driver, Panvel to Pune Cab, Panvel to Pune Taxi, Panvel to Pune Cab Service, Panvel to Pune Taxi Service, Panvel to Pune Cab Booking, Panvel to Pune Taxi Booking, Cab from Panvel to Pune, Taxi from Panvel to Pune, Best Cab Service from Pune to Panvel, Affordable Pune to Panvel Cab Service, Online Pune to Panvel Cab Booking, Online Panvel to Pune Cab Booking, 24 Hours Pune to Panvel Cab Service, Pune to Panvel One Way Taxi, Pune to Panvel One Way Cab Drop, Panvel to Pune One Way Cab, Panvel to Pune One Way Taxi, Pune to Panvel Round Trip Cab, Panvel to Pune Round Trip Cab, Pune to Panvel Outstation Cab, Pune to Panvel Private Taxi, Pune to Panvel AC Cab, Pune to Panvel Luxury Cab, Pune to Panvel Sedan Cab, Pune to Panvel Swift Dzire Cab, Pune to Panvel Hyundai Aura Cab, Pune to Panvel Hyundai Xcent Cab, Pune to Panvel Ertiga Cab, Pune to Panvel Kia Carens Cab, Pune to Panvel Toyota Rumion Cab, Pune to Panvel Innova Cab, Pune to Panvel Innova Crysta Cab, Pune to Panvel SUV Cab, Pune to Panvel Innova Crysta Cab Booking, Pune to Panvel Ertiga Cab Booking, Pune to Panvel Sedan Cab Booking, Panvel to Pune Innova Crysta Cab, Panvel to Pune Ertiga Cab, Panvel to Pune Sedan Cab, Pune to Panvel Corporate Cab Service, Pune to Panvel Business Travel Cab, Pune to Panvel Family Trip Cab, Pune to Panvel Wedding Cab Booking, Pune to Panvel Industrial Visit Cab, Pune to Taloja MIDC Cab, Pune to Panvel MIDC Cab, Pune to New Panvel Cab, Pune to Old Panvel Cab, Pune to Kalamboli Cab, Pune to Kharghar Cab, Pune to Kamothe Cab, Pune to Panvel Railway Station Cab, Pune to Khandeshwar Railway Station Cab, Pune to Orion Mall Panvel Cab, Pune to Karnala Fort Cab, Pune to Navi Mumbai International Airport Cab, Pune to Mumbai International Airport Cab, Pune to Panvel Airport Transfer Cab, Pune to Alibaug Cab, Pune to Uran Cab, Pune to Karjat Cab, Pune to Khopoli Cab, Pune to Matheran Cab, Panvel to Pune Airport Cab, Pune Airport to Panvel Cab, Pune Airport to Panvel Taxi, Panvel to Pune Airport Taxi, Pune Railway Station to Panvel Cab, Pimpri Chinchwad to Panvel Cab, Pimpri Chinchwad to Panvel Cab Service, Pimpri Chinchwad to Panvel Cab Booking, PCMC to Panvel Cab Service, PCMC to Panvel One Way Cab, PCMC to Panvel Innova Crysta Cab, Panvel to Pimpri Chinchwad Cab, Panvel to PCMC Taxi Service, Hinjawadi to Panvel Cab, Wakad to Panvel Cab, Baner to Panvel Cab, Balewadi to Panvel Cab, Kharadi to Panvel Cab, Hadapsar to Panvel Cab, Wagholi to Panvel Cab, Viman Nagar to Panvel Cab, Kothrud to Panvel Cab, Nigdi to Panvel Cab, Ravet to Panvel Cab, Akurdi to Panvel Cab, Bhosari to Panvel Cab, Moshi to Panvel Cab, Chakan to Panvel Cab, Pune to Panvel Cab Fare, Pune to Panvel Taxi Fare, Pune to Panvel Cab Charges, Pune to Panvel Taxi Charges, Pune to Panvel Cab Price, Pune to Panvel Cab Cost, Panvel to Pune Cab Fare, Panvel to Pune Cab Price, Panvel to Pune Taxi Fare, Panvel to Pune Taxi Charges, Pune to Panvel One Way Cab Fare, Pune to Panvel Round Trip Cab Fare, Pune to Panvel Innova Crysta Cab Fare, Pune to Panvel Innova Crysta Cab Price, Pune to Panvel Ertiga Cab Fare, Pune to Panvel Sedan Cab Fare, Pune to Panvel Car Rental Price, Pune to Panvel Cab Charges Per KM, Pune Airport to Panvel Taxi Fare, Pune to Panvel Long Distance Taxi Service, Pune to Panvel Doorstep Cab Booking, Customized Pune to Panvel Car Rental Package"
  />

  <link
    rel="canonical"
    href="https://www.punetaxiservices.com/pune-to-panvel-cab"
  />

  <script type="application/ld+json">
    {JSON.stringify(productSchema)}
  </script>
</Helmet>


      <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage: "url(/images/backgrounds/page-header-bg.jpg)"
          }}
        ></div>
        <div className="container">
          <div className="page-header__inner">
            <h3> {cardData.keyword}</h3>
          </div>
        </div>
      </section>











      <section>
        <div className="container-fluid p-0" >
          <div className="row container-fluid px-md-2">
            <div className="col-12 col-md-7 bg-foootr">
              <img src='/images/keyword/79.jpg' alt='img' className='img-fluid' />
              <h3 className="py-1"
                style={{
                  color: '#183765', // Red color for the title 
                  textShadow: '5px 5px 10px rgba(255, 255, 255, 0.7)', // Light shadow effect
                  fontWeight: 'bold'
                }}


              >Pune Taxi Service: {cardData.keyword} </h3><p className='fw-bold '>{cardData.headingDescription}</p>

              <div className="topPlaces">

                <p className="sectionLead">Top Places to visit from {cardData.keyword} </p>
                {cardData.topPlaces.map((place, index) => (
                  <article key={index} className="placeCard borderr" tabIndex="0">
                    <span className="placeBadge">{String(index + 1).padStart(2, "0")}</span>

                    <div className="placeBody">
                      <h4 className="placeTitle">{place.title}</h4>
                      <p className="placeDesc">{place.description}</p>

                    </div>

                    <span className="placeArrow" aria-hidden>›</span>
                  </article>
                ))}
              </div>





              <div className="services-section">
                {cardData.services.map((service, index) => (
                  <div className="service-card" key={index}>
                    <div className="service-content">
                      <h4>{service.name}</h4>
                      <span className="line"></span>
                      <p>{service.description}</p>
                    </div>

                    <div className="service-icon">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                ))}
              </div>

              <div className="keyword-grid">
                {cardData.tableData.flat().map((keyword, index) => (
                  <div key={index} className="keyword-item">
                    <span className="keyword-bullet">-</span>
                    {keyword}
                  </div>
                ))}
              </div>



              <div id="why-choose-section" className="why-choose-section">

                <h2 className="section-title text-dark">
                  Why Choose <span>Pune Taxi Service</span>
                </h2>

                <div className="bento-grid">
                  {cardData.whychoose.map((item, index) => (
                    <div className="bento-card" key={index}>

                      <div className="bento-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <h4>{item.WhyChooseheading}</h4>

                      <p>{item.WhyChoosedescription}</p>

                    </div>
                  ))}
                </div>

              </div>



              <div className="row twm-faq-section-1 m-b30">


                <div className=" col-md-12 wow fadeInDown" data-wow-delay="0.2">
                  <div className="twm-faq-info-wrap">

                    <div className="section-head left">
                      <h2 className="twm-large-title site-text-dark">FAQS {cardData.keyword} For Pune Taxi Service </h2>
                    </div>


                    <div className="twm-faq-info">
                      <div className="accordion twm-acdn" id="sf-faq-accordion">

                        <FaqSection
                          title=""
                          subtitle=""
                          items={faqData}
                        />

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <TestimonialSectionKeyword
                testimonials={testimonials}
              />


              <ContactShowcase keyword={cardData.keyword} />
            </div>

            <div className='col-12 col-md-4' >
              <div className="routeList">
                {Images.map((e, i) => {
                  const isExternal = typeof e.link === "string" && /^https?:\/\//i.test(e.link);
                  const href = isExternal ? e.link : `/${String(e.link || "").replace(/^\/+/, "")}`;

                  return (
                    <a
                      key={e.link || i}
                      href={href}
                      className="routeItem"
                      aria-label={e.text}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <div className="routeThumb">
                        <img src={e.place} alt="" loading="lazy" />
                      </div>

                      <div className="routeMeta">
                        <h6 className="routeTitle">{e.text}</h6>
                        <span className="routeUnderline" />
                      </div>

                      <span className="routeArrow" aria-hidden>›</span>
                    </a>
                  );
                })}
              </div>




              <div>
                <FleetHighway />
              </div>
              <div className="pc-contact">
                <h4 className="pc-title">Contact Information</h4>

                <div className="pc-grid">
                  {/* Phones */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fas fa-phone-alt"></i>
                      <span>Phone Numbers</span>
                    </header>

                    <div className="pc-list">
                      <a href="tel:+919552525757" className="pc-call">+91 9552525757 </a>
                    </div>


                    <div className="pc-cta">
                      <a
                        href="https://wa.me/919552525757 "
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pc-whats"
                      >
                        <i className="bi bi-whatsapp"></i> WhatsApp
                      </a>
                      <a href="tel:+919552525757 " className="pc-primary">
                        Call Now
                      </a>
                    </div>
                  </section>

                  {/* Email */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-envelope"></i>
                      <span>Email</span>
                    </header>

                    <a href="mailto:booking@punetaxiservices.com" className="pc-email">
                      booking@punetaxiservices.com
                    </a>
                  </section>

                  {/* Address */}
                  <section className="pc-tile">
                    <header className="pc-tile-head">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>Address</span>
                    </header>

                    <address className="pc-address">
                      <strong>Pune Taxi Services</strong><br />
                      Anurag Complex, Pune Solapur Road,
                      Gulmohar Park Kamte Vasti,
                      Loni Kalbhor Toll Naka,
                      Haveli, Pune-412307





                    </address>
                  </section>
                </div>
              </div>


            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default Punetopanvelcabs;