import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Punetosanglicabservice() {




const cardData = {
  keyword: "Pune to Sangli Cab",

  headingDescription:
    "Planning a family visit, business journey, or spiritual tour to Sangli? Pune Taxi Service provides comfortable Pune to Sangli Cab rental options with Swift Dzire, Toyota Etios, Ertiga, Innova Crysta, and Tempo Traveller vehicles. Discover prominent destinations including Ganpati Temple Sangli, Miraj, Narsobawadi, Audumbar, and nearby tourist attractions with customised travel packages. Choose convenient one-way cab drops or round-trip taxi rentals with doorstep pickups from Pune and Pimpri Chinchwad. Explore affordable Pune to Sangli cab fares, flexible departure schedules, personalised car rental quotations, and convenient online taxi booking for your upcoming journey.",

  topPlaces: [
    {
      title: "Shri Ganpati Temple Sangli",
      description:
        "Seek divine blessings at Shri Ganpati Temple, a prominent spiritual and historical landmark in Sangli. Pune Taxi Service offers customised family pilgrimage transportation from Pune covering Ganpati darshan, nearby temples, local sightseeing, and flexible round-trip travel arrangements."
    },
    {
      title: "Shri Dattatreya Temple Narsobawadi",
      description:
        "Experience the peaceful spiritual atmosphere of Shri Dattatreya Temple at Narsobawadi, situated near the confluence of the Krishna and Panchganga rivers. Arrange comfortable private cab transportation from Pune covering Sangli, Narsobawadi, and nearby religious destinations."
    },
    {
      title: "Shri Dattatreya Temple Audumbar",
      description:
        "Visit the sacred Shri Dattatreya Temple at Audumbar, located along the banks of the Krishna River. Arrange customised pilgrimage transportation from Pune with comfortable family vehicles, flexible temple visiting schedules, and personalised sightseeing packages covering nearby spiritual attractions."
    },
    {
      title: "Sagareshwar Wildlife Sanctuary",
      description:
        "Discover the beautiful forest landscapes, wildlife, and peaceful natural surroundings of Sagareshwar Wildlife Sanctuary in Sangli district. Arrange suitable private cab transportation from Pune for family nature outings, educational visits, and nearby sightseeing according to visitor regulations."
    },
    {
      title: "Dandoba Hills Sangli",
      description:
        "Explore the refreshing natural surroundings and scenic landscapes of Dandoba Hills near Sangli and Miraj. Pune Taxi Service supports customised private transportation for family picnics, nature outings, trekking trips, and nearby sightseeing according to seasonal weather and road accessibility."
    },
    {
      title: "Shri Kopeshwar Temple Khidrapur",
      description:
        "Discover the magnificent stone architecture and spiritual heritage of Shri Kopeshwar Temple at Khidrapur. Arrange comfortable chauffeur-driven transportation from Pune covering Sangli, Khidrapur, Narsobawadi, and nearby historical temples with customised family pilgrimage and sightseeing packages."
    },
    {
      title: "Chandoli National Park",
      description:
        "Experience the rich biodiversity and scenic Western Ghats landscapes of Chandoli National Park. Arrange suitable private cab transportation from Pune for nature holidays, wildlife excursions, and nearby accommodation transfers according to seasonal accessibility, visitor permissions, and applicable forest regulations."
    },
    {
      title: "Miraj Musical Instrument Market",
      description:
        "Discover the traditional craftsmanship and cultural heritage of Miraj, renowned for manufacturing classical Indian musical instruments. Arrange personalised private cab transportation from Pune for cultural visits, musical instrument shopping, business appointments, and customised Sangli-Miraj sightseeing packages."
    },
    {
      title: "Sangli Turmeric Market",
      description:
        "Explore Sangli's prominent turmeric trading market and agricultural business heritage. Pune Taxi Service supports customised corporate and commercial transportation from Pune for agricultural traders, business delegates, supplier meetings, market visits, and flexible return journeys according to professional requirements."
    },
    {
      title: "Shri Bahubali Temple Kumbhoj",
      description:
        "Visit the peaceful Jain pilgrimage destination of Shri Bahubali Temple at Kumbhoj near Sangli and Kolhapur. Arrange comfortable family transportation from Pune covering religious visits, nearby spiritual attractions, and customised multi-destination pilgrimage packages according to preferred travel duration."
    }
  ],

  services: [
    {
      name: "Cab from Pune to Sangli",
      description:
        "Arrange comfortable doorstep-to-destination cab transportation from Pune to Sangli with Pune Taxi Service. Choose suitable chauffeur-driven vehicles for family visits, business appointments, religious ceremonies, and residential transfers with flexible one-way or round-trip transportation arrangements."
    },
    {
      name: "Pune to Sangli Cabs",
      description:
        "Discover convenient intercity cab transportation from Pune to Sangli for personal and professional journeys. Explore suitable Swift Dzire, Ertiga, Kia Carens, and Innova Crysta vehicles with comfortable passenger seating, luggage accommodation, and personalised long-distance rental packages."
    },
    {
      name: "Pune to Sangli Cab Booking",
      description:
        "Reserve suitable private cab transportation in advance for your upcoming Sangli journey. Share your pickup address, destination, travel dates, passenger count, and preferred vehicle category with Pune Taxi Service to discuss transportation availability and personalised rental quotations."
    },
    {
      name: "Pune to Sangli Cab Service",
      description:
        "Experience comfortable chauffeur-driven cab transportation from Pune to Sangli for family journeys, business meetings, religious tours, and educational visits. Arrange suitable private vehicles covering Sangli, Miraj, Kupwad, and nearby destinations with convenient doorstep pickups and flexible rental packages."
    },
    {
      name: "Pune to Sangli Car Rental",
      description:
        "Explore flexible chauffeur-driven car rental arrangements from Pune to Sangli for family holidays, corporate appointments, and pilgrimage journeys. Choose suitable sedan, Ertiga, or Innova Crysta vehicles according to passenger requirements, luggage capacity, preferred travel schedules, and rental duration."
    },
    {
      name: "Pune to Sangli Taxi",
      description:
        "Travel conveniently from Pune to Sangli with personalised private taxi transportation from Pune Taxi Service. Arrange suitable economical sedan or spacious family vehicles for business journeys, medical appointments, religious visits, and customised long-distance travel arrangements."
    },
    {
      name: "Sangli to Pune Cab",
      description:
        "Arrange comfortable return cab transportation from Sangli to Pune for family visits, educational journeys, corporate appointments, and personal travel. Choose suitable chauffeur-driven vehicles with personalised pickup locations, flexible departure schedules, and convenient destination drops across Pune and Pimpri Chinchwad."
    },
    {
      name: "Pune to Miraj Cab",
      description:
        "Discover convenient private cab transportation from Pune to Miraj for medical appointments, family visits, business meetings, and educational journeys. Arrange suitable sedan, Ertiga, or Innova Crysta vehicles covering Miraj city, hospitals, railway station, and nearby residential destinations."
    },
    {
      name: "Miraj to Pune Cab",
      description:
        "Travel comfortably from Miraj to Pune with personalised chauffeur-driven cab transportation. Arrange suitable vehicles for hospital return journeys, family visits, corporate appointments, and residential transfers with flexible pickup schedules and customised one-way or round-trip rental packages."
    },
    {
      name: "Pune to Sangli Cab",
      description:
        "Make your upcoming Sangli journey convenient with personalised private cab rental arrangements from Pune Taxi Service. Explore suitable vehicles for family functions, religious pilgrimages, business appointments, and local sightseeing according to passenger requirements and preferred departure schedules."
    },
    {
      name: "Pune to Sangli Taxi",
      description:
        "Enjoy comfortable intercity taxi transportation from Pune to Sangli with flexible travel arrangements. Choose suitable chauffeur-driven vehicles for Ganpati Temple visits, Miraj medical appointments, commercial market journeys, and family outings with personalised pickup and destination drop schedules."
    },
    {
      name: "Pune to Sangli Cab Service",
      description:
        "Plan your Sangli district journey with customised private cab transportation covering Sangli, Miraj, Narsobawadi, Audumbar, and nearby attractions. Pune Taxi Service supports suitable vehicle rental enquiries for family pilgrimages, business travel, and flexible multi-destination sightseeing packages."
    },
    {
      name: "Pune to Sangli Taxi Service",
      description:
        "Discover personalised Pune to Sangli taxi transportation for business travellers, families, senior citizens, and individual passengers. Arrange suitable economical sedan or spacious MPV vehicles with comfortable seating, luggage accommodation, planned highway rest breaks, and flexible rental duration."
    },
    {
      name: "Cab from Pune to Sangli",
      description:
        "Begin your Sangli journey directly from your preferred pickup location across Pune and PCMC. Arrange suitable private vehicles for residential visits, agricultural market appointments, wedding functions, and religious journeys with personalised transportation quotations and flexible destination drops."
    },
    {
      name: "Taxi from Pune to Sangli",
      description:
        "Choose comfortable chauffeur-driven taxi transportation from Pune to Sangli for your upcoming intercity journey. Arrange suitable vehicles according to passenger count, luggage requirements, preferred departure timing, destination address, and selected one-way or round-trip transportation arrangements."
    },
    {
      name: "Pune to Sangli Outstation Cab",
      description:
        "Explore flexible outstation cab rental arrangements from Pune to Sangli for extended family journeys, corporate appointments, and religious sightseeing. Arrange suitable private vehicles covering Sangli, Miraj, Audumbar, Narsobawadi, and nearby destinations according to your preferred travel itinerary."
    },
    {
      name: "Pune to Sangli Car Rentals",
      description:
        "Discover customised chauffeur-driven car rentals from Pune to Sangli with suitable vehicle options for different travel requirements. Choose economical sedans, spacious Ertiga, or premium Innova Crysta for family holidays, business journeys, and flexible multi-day rental arrangements."
    },
    {
      name: "Pune to Sangli Cab Booking",
      description:
        "Organise your upcoming Sangli trip through convenient advance cab booking enquiries with Pune Taxi Service. Arrange suitable vehicles for religious tours, medical appointments in Miraj, family functions, business visits, and flexible return transportation according to preferred travel dates."
    },
    {
      name: "Pune to Sangli Taxi Booking Online",
      description:
        "Simplify your intercity travel planning through convenient online Pune to Sangli taxi booking enquiries. Share your pickup location, destination details, passenger count, luggage requirements, and travel dates to discuss suitable vehicle availability and personalised transportation quotations."
    },
    {
      name: "Pune to Sangli Cab Fare",
      description:
        "Plan your travel budget with detailed Pune to Sangli cab fare enquiries from Pune Taxi Service. Compare suitable sedan, Ertiga, and Innova Crysta rental quotations according to journey distance, travel duration, driver allowances, highway tolls, and selected trip arrangements."
    },
    {
      name: "Pune to Sangli Taxi Fare",
      description:
        "Compare personalised Pune to Sangli taxi fare quotations before confirming your upcoming journey. Applicable rental charges may depend on vehicle category, total journey distance, travel duration, driver allowances, highway tolls, parking expenses, and selected transportation packages."
    },
    {
      name: "Pune to Sangli Cab Price",
      description:
        "Explore suitable Pune to Sangli cab price quotations for family visits, religious journeys, and corporate appointments. Compare economical sedan, spacious Ertiga, and premium Innova Crysta rental options according to passenger requirements, travel dates, sightseeing stops, and applicable transportation conditions."
    },
    {
      name: "Pune to Sangli Taxi Charges",
      description:
        "Understand applicable Pune to Sangli taxi rental charges before arranging your long-distance journey. Request personalised quotations covering vehicle category, minimum billable kilometres, driver allowances, highway tolls, parking expenses, night travel conditions, and additional sightseeing transportation requirements."
    },
    {
      name: "Best Pune to Sangli Cab Service",
      description:
        "Choose suitable Pune to Sangli cab transportation by considering vehicle condition, driver credentials, passenger comfort, rental transparency, and travel requirements. Pune Taxi Service supports personalised transportation enquiries for family journeys, corporate travel, Miraj hospital visits, and religious pilgrimages."
    },
    {
      name: "Cheap Pune to Sangli Cab",
      description:
        "Discover budget-friendly Pune to Sangli cab rental arrangements without overlooking passenger comfort and vehicle suitability. Compare economical Swift Dzire, Hyundai Aura, and other sedan rental quotations according to passenger count, luggage requirements, travel dates, and applicable transportation charges."
    },
    {
      name: "Pune to Sangli One Way Cab",
      description:
        "Arrange convenient single-direction transportation from Pune to Sangli for residential transfers, family visits, educational journeys, and extended personal stays. Choose suitable chauffeur-driven vehicles with personalised doorstep pickups and flexible destination drops according to applicable one-way rental conditions."
    },
    {
      name: "Pune to Sangli Round Trip Taxi",
      description:
        "Plan complete onward and return transportation between Pune and Sangli with customised round-trip taxi packages. Arrange suitable private vehicles covering Ganpati Temple, Miraj, Narsobawadi, Audumbar, and nearby sightseeing attractions according to preferred travel duration and return schedules."
    },
    {
      name: "Pune to Sangli Innova Cab",
      description:
        "Experience spacious Toyota Innova transportation for comfortable family journeys from Pune to Sangli. Arrange suitable vehicle configurations with comfortable passenger seating, luggage accommodation, flexible sightseeing schedules, and customised rental packages covering Sangli, Miraj, and nearby religious destinations."
    },
    {
      name: "Pune to Sangli Innova Crysta Cab",
      description:
        "Choose premium Toyota Innova Crysta transportation for your upcoming Pune to Sangli road journey. Arrange suitable chauffeur-driven vehicles for family holidays, senior citizen pilgrimages, corporate appointments, and customised Sangli district sightseeing packages according to passenger requirements."
    },
    {
      name: "Pune to Sangli Ertiga Cab",
      description:
        "Enjoy economical and spacious Maruti Suzuki Ertiga transportation from Pune to Sangli for family visits and small group journeys. Arrange suitable vehicle configurations according to passenger seating requirements, luggage capacity, preferred sightseeing destinations, and flexible rental duration."
    },
    {
      name: "Pune to Sangli Sedan Cab",
      description:
        "Discover budget-friendly sedan cab rental arrangements from Pune to Sangli for individual travellers, couples, and small families. Choose suitable Swift Dzire, Hyundai Aura, or Toyota Etios vehicles according to passenger requirements, luggage capacity, and preferred travel schedules."
    },
    {
      name: "Pune to Sangli SUV Taxi",
      description:
        "Arrange spacious SUV or MPV taxi transportation from Pune to Sangli for comfortable family holidays and corporate journeys. Explore suitable vehicle options according to passenger count, luggage requirements, travel comfort, preferred sightseeing destinations, and personalised long-distance rental quotations."
    },
    {
      name: "Pune to Sangli AC Cab",
      description:
        "Experience comfortable air-conditioned private cab transportation from Pune to Sangli for extended highway journeys, business appointments, and religious tours. Choose suitable AC sedan, Ertiga, Kia Carens, or Innova Crysta vehicles according to passenger requirements and preferred travel schedules."
    },
    {
      name: "Pune to Sangli Sedan Cab",
      description:
        "Choose economical sedan transportation from Pune to Sangli for comfortable journeys with smaller passenger groups. Pune Taxi Service supports customised sedan rental enquiries for Miraj medical appointments, business meetings, family visits, and flexible one-way or round-trip transportation."
    },
    {
      name: "Pune to Sangli Dzire Cab",
      description:
        "Enjoy economical Maruti Suzuki Swift Dzire transportation from Pune to Sangli for individual travellers, couples, and small families. Arrange suitable chauffeur-driven sedan rentals with comfortable passenger seating, convenient doorstep pickups, luggage accommodation, and personalised travel quotations."
    },
    {
      name: "Pune to Sangli Etios Cab",
      description:
        "Explore comfortable Toyota Etios cab rental arrangements from Pune to Sangli for family visits, business appointments, and long-distance personal journeys. Arrange suitable chauffeur-driven vehicles according to passenger count, luggage requirements, preferred departure schedules, and vehicle availability."
    },
    {
      name: "Pune to Sangli Ertiga Cab",
      description:
        "Make your upcoming Sangli family journey comfortable with Maruti Suzuki Ertiga rental transportation. Choose suitable spacious vehicle configurations for wedding functions, Narsobawadi darshan, Audumbar Temple visits, and extended Sangli district sightseeing with personalised pickup schedules and flexible return arrangements."
    },
    {
      name: "Pune to Sangli Innova Cab",
      description:
        "Arrange comfortable Toyota Innova transportation from Pune to Sangli for extended family journeys, corporate appointments, and religious pilgrimages. Explore suitable chauffeur-driven vehicle configurations with spacious interiors, luggage accommodation, planned rest breaks, and customised multi-destination rental packages."
    },
    {
      name: "Pune to Sangli Innova Crysta",
      description:
        "Experience premium long-distance travel with Toyota Innova Crysta rental arrangements from Pune Taxi Service. Arrange comfortable transportation from Pune to Sangli for wedding functions, executive meetings, religious ceremonies, and customised sightseeing packages covering Miraj and nearby attractions."
    },
    {
      name: "Pune to Sangli SUV Cab",
      description:
        "Choose spacious SUV or MPV cab transportation from Pune to Sangli for family holidays, religious journeys, and professional travel. Arrange suitable chauffeur-driven vehicles according to passenger seating requirements, luggage capacity, preferred destinations, and applicable long-distance rental conditions."
    },
    {
      name: "Pune to Sangli 7-Seater Cab",
      description:
        "Plan comfortable family transportation from Pune to Sangli with suitable seven-seater Ertiga, Innova, or Innova Crysta rental configurations. Confirm actual passenger seating capacity excluding the driver, luggage requirements, preferred travel schedules, and applicable rental conditions before booking."
    },
    {
      name: "Pune to Sangli Tempo Traveller",
      description:
        "Organise convenient group transportation from Pune to Sangli with suitable Tempo Traveller rental arrangements. Arrange comfortable vehicles for extended families, religious groups, wedding guests, corporate teams, and customised Sangli-Miraj sightseeing tours according to passenger count and vehicle availability."
    },
    {
      name: "Pune to Sangli 12-Seater Traveller",
      description:
        "Choose suitable twelve-seater Tempo Traveller rental transportation from Pune to Sangli for family functions, pilgrimage groups, and corporate outings. Discuss actual passenger seating capacity, luggage requirements, preferred pickup locations, travel schedules, and applicable group transportation rental conditions."
    },
    {
      name: "Pune to Sangli Minibus",
      description:
        "Arrange convenient minibus transportation from Pune to Sangli for wedding groups, educational tours, religious journeys, and corporate events. Explore suitable group vehicle configurations according to passenger count, luggage requirements, preferred travel dates, and customised multi-day rental quotations."
    },
    {
      name: "Pune to Sangli Luxury Cab",
      description:
        "Upgrade your long-distance journey with premium chauffeur-driven cab transportation from Pune to Sangli. Explore suitable Innova Crysta and premium vehicle options for business delegates, senior executives, special family occasions, and comfortable personalised travel arrangements."
    },
    {
      name: "Hinjewadi to Sangli Cab",
      description:
        "Arrange convenient private cab transportation from Hinjewadi to Sangli for IT professionals, families, and corporate travellers. Choose suitable sedan, Ertiga, or Innova Crysta vehicles covering Hinjewadi Phase 1, Phase 2, Phase 3, and surrounding residential locations."
    },
    {
      name: "Wakad to Sangli Cab",
      description:
        "Make your upcoming Sangli journey convenient with customised cab rental arrangements directly from Wakad. Pune Taxi Service supports personalised transportation enquiries for family visits, religious ceremonies, business journeys, and Miraj medical appointments according to preferred travel schedules."
    },
    {
      name: "Baner to Sangli Cab",
      description:
        "Travel comfortably from Baner to Sangli with personalised chauffeur-driven cab transportation. Arrange suitable pickups from Baner, Balewadi, and nearby residential or commercial locations for family journeys, corporate appointments, religious tours, and flexible long-distance rental packages."
    },
    {
      name: "Aundh to Sangli Cab",
      description:
        "Discover convenient doorstep cab transportation from Aundh Pune to Sangli for family visits, educational journeys, and professional travel. Choose suitable economical sedan or spacious family vehicles according to passenger requirements, luggage capacity, preferred departure schedules, and personalised rental quotations."
    },
    {
      name: "Kothrud to Sangli Cab",
      description:
        "Begin your Sangli journey directly from Kothrud with comfortable private cab transportation from Pune Taxi Service. Arrange suitable vehicles covering Kothrud, Karve Nagar, Bavdhan, and nearby residential locations with flexible one-way drops and customised round-trip rental arrangements."
    },
    {
      name: "Hadapsar to Sangli Cab",
      description:
        "Arrange comfortable private cab transportation from Hadapsar to Sangli for family functions, business appointments, and religious journeys. Choose suitable chauffeur-driven vehicles with convenient pickups from Magarpatta, Amanora, Hadapsar, and nearby areas according to passenger requirements and travel schedules."
    },
    {
      name: "Kharadi to Sangli Cab",
      description:
        "Simplify long-distance travel from Kharadi to Sangli with personalised private cab transportation. Arrange suitable vehicles for IT professionals, corporate executives, and families covering EON IT Park, World Trade Center, and surrounding residential locations with flexible rental packages."
    },
    {
      name: "Viman Nagar to Sangli Cab",
      description:
        "Discover convenient cab transportation from Viman Nagar to Sangli for family journeys, airport-related transfers, and corporate appointments. Arrange suitable sedan, Ertiga, or Innova Crysta vehicles with personalised doorstep pickups, luggage accommodation, and flexible destination drop arrangements."
    },
    {
      name: "Swargate to Sangli Cab",
      description:
        "Choose comfortable private cab transportation from Swargate to Sangli for family visits, personal journeys, and professional travel. Arrange suitable pickups from Swargate, Market Yard, Mukund Nagar, and nearby locations with flexible one-way or round-trip transportation packages."
    },
    {
      name: "Shivajinagar to Sangli Cab",
      description:
        "Arrange convenient intercity cab transportation from Shivajinagar to Sangli for business appointments, educational visits, family journeys, and personal travel. Choose suitable chauffeur-driven vehicles with personalised pickup locations, comfortable passenger seating, luggage accommodation, and flexible destination drops."
    },
    {
      name: "PCMC to Sangli Cab",
      description:
        "Discover comfortable long-distance cab transportation from PCMC to Sangli with Pune Taxi Service. Arrange suitable vehicles covering Pimpri, Chinchwad, Bhosari, Nigdi, Akurdi, Ravet, and surrounding areas for family journeys, corporate appointments, and customised religious travel packages."
    },
    {
      name: "Pimpri-Chinchwad to Sangli Cab",
      description:
        "Experience personalised private cab transportation from Pimpri-Chinchwad to Sangli for family functions, religious journeys, and professional travel. Choose suitable sedan, Ertiga, Kia Carens, or Innova Crysta vehicles with convenient doorstep pickups and flexible return transportation arrangements."
    },
    {
      name: "Pune Railway Station to Sangli Cab",
      description:
        "Continue your onward journey from Pune Railway Station to Sangli with comfortable private cab transportation. Arrange suitable chauffeur-driven vehicles according to confirmed train arrival schedules, passenger count, luggage requirements, destination address, and preferred long-distance travel arrangements."
    }
  ],

  tableData: [
    ["Cab from Pune to Sangli"],
    ["Pune to Sangli Cabs"],
    ["Pune to Sangli Cab Booking"],
    ["Pune to Sangli Cab Service"],
    ["Pune to Sangli Car Rental"],
    ["Pune to Sangli Taxi"],
    ["Sangli to Pune Cab"],
    ["Pune to Miraj Cab"],
    ["Miraj to Pune Cab"],
    ["Pune to Sangli Cab"],
    ["Pune to Sangli Taxi"],
    ["Pune to Sangli Cab Service"],
    ["Pune to Sangli Taxi Service"],
    ["Cab from Pune to Sangli"],
    ["Taxi from Pune to Sangli"],
    ["Pune to Sangli Outstation Cab"],
    ["Pune to Sangli Car Rentals"],
    ["Pune to Sangli Cab Booking"],
    ["Pune to Sangli Taxi Booking Online"],
    ["Pune to Sangli Cab Fare"],
    ["Pune to Sangli Taxi Fare"],
    ["Pune to Sangli Cab Price"],
    ["Pune to Sangli Taxi Charges"],
    ["Best Pune to Sangli Cab Service"],
    ["Cheap Pune to Sangli Cab"],
    ["Pune to Sangli One Way Cab"],
    ["Pune to Sangli Round Trip Taxi"],
    ["Pune to Sangli Innova Cab"],
    ["Pune to Sangli Innova Crysta Cab"],
    ["Pune to Sangli Ertiga Cab"],
    ["Pune to Sangli Sedan Cab"],
    ["Pune to Sangli SUV Taxi"],
    ["Pune to Sangli AC Cab"],
    ["Pune to Sangli Sedan Cab"],
    ["Pune to Sangli Dzire Cab"],
    ["Pune to Sangli Etios Cab"],
    ["Pune to Sangli Ertiga Cab"],
    ["Pune to Sangli Innova Cab"],
    ["Pune to Sangli Innova Crysta"],
    ["Pune to Sangli SUV Cab"],
    ["Pune to Sangli 7-Seater Cab"],
    ["Pune to Sangli Tempo Traveller"],
    ["Pune to Sangli 12-Seater Traveller"],
    ["Pune to Sangli Minibus"],
    ["Pune to Sangli Luxury Cab"],
    ["Hinjewadi to Sangli Cab"],
    ["Wakad to Sangli Cab"],
    ["Baner to Sangli Cab"],
    ["Aundh to Sangli Cab"],
    ["Kothrud to Sangli Cab"],
    ["Hadapsar to Sangli Cab"],
    ["Kharadi to Sangli Cab"],
    ["Viman Nagar to Sangli Cab"],
    ["Swargate to Sangli Cab"],
    ["Shivajinagar to Sangli Cab"],
    ["PCMC to Sangli Cab"],
    ["Pimpri-Chinchwad to Sangli Cab"],
    ["Pune Railway Station to Sangli Cab"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable Pune To Sangli And Miraj Cab Service",
      WhyChoosedescription:
        "Enjoy comfortable intercity transportation with Pune Taxi Service for family visits, business appointments, and medical journeys. Arrange suitable chauffeur-driven vehicles, convenient doorstep pickups, flexible departure schedules, luggage accommodation, and personalised destination drops across Sangli, Miraj, and Kupwad."
    },
    {
      WhyChooseheading: "Affordable Pune To Sangli Cab Fare And Transparent Rental Quotations",
      WhyChoosedescription:
        "Plan your Sangli journey budget with detailed cab rental quotations. Compare suitable sedan, Ertiga, and Innova Crysta options according to journey distance, travel duration, driver allowances, highway tolls, parking expenses, and applicable transportation charges."
    },
    {
      WhyChooseheading: "Premium Innova Crysta Ertiga Dzire And Etios Rentals For Sangli",
      WhyChoosedescription:
        "Choose economical Swift Dzire, comfortable Toyota Etios, spacious Ertiga, or premium Innova Crysta for your Sangli journey. Arrange suitable chauffeur-driven vehicles according to passenger seating requirements, luggage capacity, travel comfort, and preferred rental duration."
    },
    {
      WhyChooseheading: "Customised Sangli Ganpati Narsobawadi And Audumbar Darshan Packages",
      WhyChoosedescription:
        "Discover sacred pilgrimage destinations around Sangli with customised private transportation from Pune Taxi Service. Arrange comfortable family vehicles covering Ganpati Temple, Narsobawadi, Audumbar, Khidrapur, and nearby religious attractions according to preferred temple schedules and travel duration."
    },
    {
      WhyChooseheading: "Flexible Pune To Sangli One Way And Round Trip Taxi Packages",
      WhyChoosedescription:
        "Select convenient one-way cab drops or complete round-trip transportation according to your travel requirements. Arrange suitable private vehicles for residential transfers, family functions, business appointments, religious sightseeing, and flexible return journeys with personalised rental quotations."
    },
    {
      WhyChooseheading: "Spacious Tempo Traveller And Minibus Rentals For Sangli Group Tours",
      WhyChoosedescription:
        "Organise comfortable group transportation from Pune to Sangli with suitable Tempo Traveller and minibus rental options. Arrange personalised travel packages for wedding guests, religious groups, extended families, corporate teams, and educational outings according to passenger requirements."
    },
    {
      WhyChooseheading: "Convenient Doorstep Cab Pickup Across Pune And Pimpri Chinchwad",
      WhyChoosedescription:
        "Begin your Sangli journey directly from your preferred pickup location across Pune and PCMC. Arrange suitable cab transportation from Hinjewadi, Wakad, Baner, Kothrud, Hadapsar, Kharadi, Viman Nagar, and Pune Railway Station according to availability and departure schedules."
    },
    {
      WhyChooseheading: "Easy Online Pune To Sangli And Sangli To Pune Cab Booking",
      WhyChoosedescription:
        "Organise your onward or return journey through convenient online cab booking enquiries with Pune Taxi Service. Share your pickup address, destination, travel dates, passenger count, and preferred vehicle category to discuss suitable transportation availability and personalised rental quotations."
    }
  ]
};


const faqData = [
  {
    question: "How can I book Pune to Sangli Cab Service with Pune Taxi Service?",
    answer: "Planning a family visit, business trip, religious pilgrimage, or agricultural market visit to Sangli? Pune Taxi Service helps passengers explore personalised private cab arrangements according to their travel requirements. Provide your pickup address, journey dates, destination details, passenger count, and luggage requirements to discuss suitable vehicle categories, convenient departure timings, one-way transfers, round-trip packages, and estimated rental charges."
  },
  {
    question: "What are the charges for Pune to Sangli Cab Service?",
    answer: "Pune to Sangli cab fares depend on the selected vehicle model, total travelling distance, rental duration, and additional destination stops. Customers can enquire about economical sedan rentals, spacious SUVs, and customised outstation travel packages. Pune Taxi Service can discuss personalised fare quotations, highway tolls, parking expenses, driver allowances, waiting charges, and applicable minimum kilometre requirements before confirming the reservation."
  },
  {
    question: "What is the distance and travel time from Pune to Sangli by cab?",
    answer: "The road distance between Pune and Sangli is approximately 230 to 250 kilometres, with an estimated travelling duration of four and a half to six hours. A commonly preferred route follows National Highway 48 through Shirwal, Satara, and Karad before continuing towards Sangli. Actual journey duration depends on highway traffic, pickup location, selected route, weather conditions, and refreshment breaks."
  },
  {
    question: "Which vehicles are available for Pune to Sangli Cab Booking?",
    answer: "Individual travellers and small families can enquire about Swift Dzire, Hyundai Aura, Honda Amaze, and Hyundai Xcent rentals for economical transportation. Maruti Suzuki Ertiga, Toyota Rumion, Kia Carens, and Innova Crysta may suit passengers requiring additional seating comfort. Pune Taxi Service can also discuss Tempo Traveller and Force Urbania rentals for wedding groups and family excursions, subject to vehicle availability."
  },
  {
    question: "Can I book a one-way cab from Pune to Sangli and Miraj?",
    answer: "One-way cab rentals are convenient for passengers visiting their hometowns, attending medical appointments, pursuing educational opportunities, or travelling for professional commitments. Popular drop locations include Vishrambag, Kupwad, Sangli Market Yard, Madhavnagar, Miraj, and nearby residential areas. Pune Taxi Service can discuss direct destination transfers, personalised doorstep pickups, flexible departure schedules, luggage accommodation, and estimated one-way transportation charges."
  },
  {
    question: "Can I visit Sangli Ganpati Temple and Narsobachi Wadi with Pune to Sangli Cab Service?",
    answer: "Devotees can enjoy a meaningful spiritual journey by combining Shri Ganapati Temple in Sangli with Shri Dattatreya Temple at Narsobachi Wadi. Additional pilgrimage destinations may include Audumbar Datta Temple, Khidrapur Kopeshwar Temple, and Bahubali Kumbhoj. Pune Taxi Service can discuss customised religious tour itineraries, convenient darshan schedules, driver waiting arrangements, additional travelling distances, and estimated pilgrimage transportation expenses."
  },
  {
    question: "Is Pune to Sangli Cab Service suitable for corporate and agricultural business travel?",
    answer: "Sangli is an important commercial centre known for turmeric trading, grape cultivation, agricultural markets, and manufacturing industries. Business professionals can enquire about dedicated cab transportation to Sangli Market Yard, Kupwad MIDC, Miraj MIDC, Tasgaon, and nearby industrial establishments. Pune Taxi Service can discuss executive vehicle rentals, multiple business destination stops, flexible meeting schedules, factory visits, and estimated corporate transportation charges."
  },
  {
    question: "Which tourist attractions can I explore with a Pune to Sangli Cab?",
    answer: "Discover Sangli's cultural heritage and natural surroundings by visiting Sangli Ganapati Temple, Krishna River Ghat, Sangli Fort, and nearby historical attractions. Travellers can also plan extended excursions to Dandoba Hills, Chandoli National Park, and Sagareshwar Wildlife Sanctuary. Pune Taxi Service can discuss personalised sightseeing routes, suitable vehicle categories, additional destination stops, multi-day travel arrangements, and estimated sightseeing transportation expenses."
  },
  {
    question: "Which pickup locations are covered by Pune to Sangli Cab Service?",
    answer: "Sangli outstation cab pickup enquiries can cover locations such as Swargate, Mukund Nagar, Parvati, Sahakar Nagar, Bibwewadi, Market Yard, Gultekdi, Dhankawadi, Katraj, Ambegaon, Narhe, Warje, Kothrud, Kondhwa, Hadapsar, and Pimpri Chinchwad. Passengers can also discuss pickups from Pune Airport, Pune Railway Station, hotels, hospitals, corporate offices, and residential societies by providing their exact boarding address to Pune Taxi Service."
  },
  {
    question: "Why should I choose Pune Taxi Service for Pune to Sangli Cab Booking?",
    answer: "Flexible private transportation makes travelling to Sangli convenient for family celebrations, medical appointments, religious tours, commercial meetings, and weekend excursions. Pune Taxi Service helps customers explore suitable sedan and SUV rentals, doorstep pickup arrangements, one-way transfers, round-trip packages, and customised Sangli Miraj sightseeing itineraries. Passengers can discuss preferred departure timings, convenient refreshment stops, additional destination requirements, and estimated rental quotations before finalising their booking."
  }
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Ravindra Patil",
    feedback: "I was searching for Pune to Sangli Cab Service for business meetings at Sangli Market Yard and Kupwad MIDC. Pune Taxi Service provided detailed information about Swift Dzire rental options, convenient doorstep pickup arrangements, multiple commercial destination stops, and estimated round-trip transportation charges. Their professional communication helped me organise my business journey according to my meeting schedules and travel requirements.",
    rating: 5
  },
  {
    id: 2,
    name: "Mrs. Madhura Chougule",
    feedback: "Our family wanted to visit Sangli Ganapati Temple, Narsobachi Wadi, and Audumbar Datta Temple during a weekend pilgrimage. Pune Taxi Service explained suitable Innova Crysta rental options, customised religious sightseeing routes, flexible departure timings, additional temple stops, and estimated transportation expenses. Their helpful guidance made it easier to organise our spiritual journey according to our preferred darshan schedules, family comfort requirements, and travel budget.",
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
  "name": "Pune to Sangli Cab",
  "image": "https://www.punetaxiservices.com/assets/images/pune-to-sangli-cab.webp",
  "description": "Whether you are travelling to Sangli for a family celebration, commercial appointment, medical visit or religious journey, Pune Taxi Service provides Pune to Sangli Cab with flexible transportation arrangements. Our Pune to Miraj Cab Service accommodates passengers visiting hospitals, educational institutions, business establishments and residential locations across Miraj. Customers looking for a Cab from Pune to Sangli can choose chauffeur-driven vehicles including Swift Dzire, Hyundai Aura, Hyundai Xcent, Ertiga, Kia Carens, Toyota Rumion and Innova Crysta according to availability, passenger count and luggage requirements. Pune to Sangli Cabs offer convenient doorstep pickup, flexible departure schedules and personalized destination drops. Advance Pune to Sangli Cab Booking helps passengers organize their transportation according to their preferred travel dates. Pune to Sangli Cab Service accommodates one-way transfers, round trips, corporate journeys and extended family visits. Customers choosing Pune to Sangli Car Rental can customize their itinerary with additional stops and nearby destinations. Pune to Sangli Taxi provides private transportation for individual passengers, couples, families and business travellers. Sangli to Pune Cab accommodates return journeys to Pune Airport, Pune Railway Station, Hinjawadi, Kharadi, Hadapsar and Pimpri Chinchwad. Customers requiring Miraj to Pune Cab can arrange convenient pickup from Miraj Railway Station, hospitals, hotels and residential locations. Pune to Sangli Innova Crysta Cab provides spacious seating and additional luggage capacity for family journeys, while Pune to Sangli Ertiga Cab accommodates small groups. Sedan taxis provide an economical transportation option for individual passengers and couples. Business travellers can arrange transportation to Sangli MIDC, Kupwad MIDC, Miraj MIDC and nearby commercial areas. Religious and sightseeing journeys can include Sangli Ganapati Temple, Audumbar Datta Temple, Narsobachi Wadi, Dandoba Hills and other nearby attractions. Customized travel itineraries can also include Tasgaon, Islampur, Vita, Palus, Jat and surrounding destinations. Pickup arrangements can be made from Pune Airport, Pune Railway Station, Katraj, Swargate, Hinjawadi, Wakad, Baner, Balewadi, Kharadi, Hadapsar and Viman Nagar. Pimpri Chinchwad to Sangli Cab Service accommodates passengers travelling from Nigdi, Ravet, Akurdi, Bhosari, Moshi and nearby PCMC locations. Customers searching for Pune to Sangli Cab Fare, Sangli to Pune Taxi Charges or Pune to Miraj Innova Crysta Cab Price can share their travel dates, pickup address, destination, passenger count and preferred vehicle to receive a customized quotation. Final rental charges depend on vehicle selection, travel distance, trip duration, tolls, parking and applicable driver charges.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Taxi Service"
  },
  // Development placeholders: replace with verified customer ratings.
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "29467"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punetaxiservices.com/pune-to-sangli-cab"
  }
};




  return (
    <div>
<Helmet>
  <title>Pune to Sangli Cab | Pune to Miraj Cab Service | +91 9552525757</title>

  <meta
    name="description"
    content="Book Pune to Sangli Cab and Pune to Miraj Cab Service with Pune Taxi Service. Sedan, Ertiga and Innova Crysta for one-way and round trip journeys."
  />

  <meta
    name="keywords"
    content="Pune to Sangli Cab, Pune to Miraj Cab Service, Cab from Pune to Sangli, Pune to Sangli Cabs, Pune to Sangli Cab Booking, Pune to Sangli Cab Service, Pune to Sangli Car Rental, Pune to Sangli Taxi, Sangli to Pune Cab, Pune to Miraj Cab, Miraj to Pune Cab, Pune to Sangli Taxi Service, Pune to Sangli Taxi Booking, Taxi from Pune to Sangli, Cab from Sangli to Pune, Taxi from Sangli to Pune, Sangli to Pune Taxi, Sangli to Pune Cab Service, Sangli to Pune Taxi Service, Sangli to Pune Cab Booking, Sangli to Pune Taxi Booking, Pune to Sangli Car Hire, Pune to Sangli Car Rental with Driver, Best Cab Service from Pune to Sangli, Affordable Pune to Sangli Cab Service, Cheap Pune to Sangli Cab, Online Pune to Sangli Cab Booking, Online Sangli to Pune Cab Booking, 24 Hours Pune to Sangli Cab Service, Pune to Sangli One Way Cab, Pune to Sangli One Way Taxi, Pune to Sangli One Way Cab Drop, Sangli to Pune One Way Cab, Sangli to Pune One Way Taxi, Pune to Sangli Round Trip Cab, Sangli to Pune Round Trip Cab, Pune to Sangli Outstation Cab, Pune to Sangli Private Taxi, Pune to Sangli AC Cab, Pune to Sangli Luxury Cab, Pune to Sangli Sedan Cab, Pune to Sangli Swift Dzire Cab, Pune to Sangli Hyundai Aura Cab, Pune to Sangli Hyundai Xcent Cab, Pune to Sangli Ertiga Cab, Pune to Sangli Kia Carens Cab, Pune to Sangli Toyota Rumion Cab, Pune to Sangli Innova Cab, Pune to Sangli Innova Crysta Cab, Pune to Sangli SUV Cab, Pune to Sangli Innova Crysta Cab Booking, Pune to Sangli Ertiga Cab Booking, Pune to Sangli Sedan Cab Booking, Sangli to Pune Innova Crysta Cab, Sangli to Pune Ertiga Cab, Sangli to Pune Sedan Cab, Pune to Miraj Taxi, Pune to Miraj Taxi Service, Pune to Miraj Cab Booking, Pune to Miraj Car Rental, Pune to Miraj One Way Cab, Pune to Miraj Round Trip Cab, Pune to Miraj Innova Crysta Cab, Pune to Miraj Ertiga Cab, Pune to Miraj Sedan Cab, Miraj to Pune Taxi, Miraj to Pune Cab Service, Miraj to Pune Cab Booking, Miraj to Pune One Way Cab, Pune to Sangli Corporate Cab Service, Pune to Sangli Business Travel Cab, Pune to Sangli Family Trip Cab, Pune to Sangli Wedding Cab Booking, Pune to Sangli MIDC Cab, Pune to Kupwad MIDC Cab, Pune to Miraj MIDC Cab, Pune to Sangli Railway Station Cab, Pune to Miraj Railway Station Cab, Pune to Sangli Ganapati Temple Cab, Pune to Audumbar Datta Temple Cab, Pune to Narsobachi Wadi Cab, Pune to Dandoba Hills Cab, Pune to Tasgaon Cab, Pune to Islampur Cab, Pune to Vita Cab, Pune to Palus Cab, Pune to Jat Cab, Pune to Sangli Sightseeing Cab, Pune to Sangli Tour Package, Pune to Sangli Religious Tour Package, Pune Airport to Sangli Cab, Pune Airport to Sangli Taxi, Sangli to Pune Airport Cab, Sangli to Pune Airport Taxi, Pune Airport to Miraj Cab, Miraj to Pune Airport Cab, Pune Railway Station to Sangli Cab, Pimpri Chinchwad to Sangli Cab, Pimpri Chinchwad to Sangli Cab Service, Pimpri Chinchwad to Sangli Cab Booking, PCMC to Sangli Cab Service, PCMC to Sangli One Way Cab, PCMC to Sangli Innova Crysta Cab, PCMC to Miraj Cab, Sangli to Pimpri Chinchwad Cab, Hinjawadi to Sangli Cab, Wakad to Sangli Cab, Baner to Sangli Cab, Balewadi to Sangli Cab, Kharadi to Sangli Cab, Hadapsar to Sangli Cab, Viman Nagar to Sangli Cab, Kothrud to Sangli Cab, Katraj to Sangli Cab, Swargate to Sangli Cab, Nigdi to Sangli Cab, Ravet to Sangli Cab, Akurdi to Sangli Cab, Bhosari to Sangli Cab, Moshi to Sangli Cab, Pune to Sangli Cab Fare, Pune to Sangli Taxi Fare, Pune to Sangli Cab Charges, Pune to Sangli Taxi Charges, Pune to Sangli Cab Price, Pune to Sangli Cab Cost, Sangli to Pune Cab Fare, Sangli to Pune Cab Price, Sangli to Pune Taxi Fare, Sangli to Pune Taxi Charges, Pune to Miraj Cab Fare, Pune to Miraj Taxi Fare, Pune to Miraj Cab Price, Miraj to Pune Cab Fare, Pune to Sangli One Way Cab Fare, Pune to Sangli Round Trip Cab Fare, Pune to Sangli Innova Crysta Cab Fare, Pune to Sangli Innova Crysta Cab Price, Pune to Sangli Ertiga Cab Fare, Pune to Sangli Sedan Cab Fare, Pune to Miraj Innova Crysta Cab Price, Pune to Sangli Car Rental Price, Pune to Sangli Cab Charges Per KM, Pune Airport to Sangli Taxi Fare, Pune to Sangli Long Distance Taxi Service, Pune to Sangli Doorstep Cab Booking, Customized Pune to Sangli Car Rental Package"
  />

  <link
    rel="canonical"
    href="https://www.punetaxiservices.com/pune-to-sangli-cab"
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
              <img src='/images/keyword/63.jpg' alt='img' className='img-fluid' />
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

export default Punetosanglicabservice;