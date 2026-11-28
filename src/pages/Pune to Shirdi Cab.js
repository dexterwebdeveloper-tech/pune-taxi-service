import BusRatesTable from './BusRatesTable';
import './smallkey.css';
import { Helmet } from 'react-helmet';
import FaqSection from './FAQKeyword';
import FleetHighway from './FleetHighway';
import ContactShowcase from './phoneToWhatsApp';
import TestimonialSectionKeyword from './TestimonialSectionKeyword';

function Punetoshirdicabs() {







const cardData = {
  keyword: "Pune to Shirdi Cab",

  headingDescription:
    "Plan a peaceful Shri Sai Baba darshan journey with Pune Taxi Service, offering comfortable Pune to Shirdi Cab rental arrangements for families, devotees, and senior citizens. Choose from Swift Dzire, Hyundai Aura, Ertiga, and premium Innova Crysta cabs for one-way transfers, round trips, and customised pilgrimage tours. Arrange convenient pickups from Pune Airport, Pimpri Chinchwad, and surrounding locations. Explore Shirdi Sai Baba Temple, Dwarkamai, and Shani Shingnapur with flexible travel schedules. Book your Pune to Shirdi taxi online and enquire about affordable cab fares and suitable vehicle availability.",

  topPlaces: [
    {
      title: "Shri Sai Baba Samadhi Mandir",
      description:
        "Visit the sacred Shri Sai Baba Samadhi Mandir in Shirdi with comfortable private cab transportation from Pune. Devotees can arrange personalised family pilgrimage journeys, accommodation transfers, and flexible return transportation according to temple darshan schedules and religious requirements."
    },
    {
      title: "Dwarkamai",
      description:
        "Discover the spiritual significance of Dwarkamai, where Shri Sai Baba spent a considerable part of his life. Include this revered religious attraction in your Pune to Shirdi cab itinerary alongside Samadhi Mandir, Chavadi, and other nearby pilgrimage destinations."
    },
    {
      title: "Sai Baba Chavadi",
      description:
        "Explore the sacred Sai Baba Chavadi, an important religious landmark associated with the life of Shri Sai Baba. Arrange comfortable family transportation from Pune to Shirdi and include this peaceful spiritual destination in your personalised darshan itinerary."
    },
    {
      title: "Gurusthan",
      description:
        "Visit Gurusthan, a revered spiritual location associated with Shri Sai Baba and the sacred neem tree. Pune Taxi Service helps devotees arrange suitable Shirdi pilgrimage transportation covering prominent religious attractions according to their preferred temple visiting schedules."
    },
    {
      title: "Shani Shingnapur",
      description:
        "Combine your Shirdi Sai Baba pilgrimage with a visit to the famous Shri Shani Dev Temple at Shani Shingnapur. Choose suitable sedan, Ertiga, or Innova Crysta transportation for a customised religious journey from Pune covering both sacred destinations."
    },
    {
      title: "Lendi Baug",
      description:
        "Experience the peaceful surroundings of Lendi Baug, a spiritual garden closely associated with Shri Sai Baba. Include this religious attraction in your Shirdi sightseeing itinerary while arranging convenient private cab transportation for family members and senior citizens."
    },
    {
      title: "Khandoba Mandir Shirdi",
      description:
        "Visit the historical Khandoba Mandir, associated with Shri Sai Baba's arrival in Shirdi. Plan comfortable private transportation from Pune and explore this sacred temple alongside other important religious landmarks during your personalised Shirdi darshan journey."
    },
    {
      title: "Sai Heritage Village",
      description:
        "Discover cultural exhibits and representations of Shri Sai Baba's life at Sai Heritage Village. Families visiting Shirdi can include this attraction in their sightseeing plans with suitable private cab transportation according to attraction timings and applicable entry requirements."
    },
    {
      title: "Shri Saibaba Sansthan Museum",
      description:
        "Explore historical belongings and exhibits associated with Shri Sai Baba at the museum in Shirdi. Devotees can include this meaningful attraction in their pilgrimage itinerary alongside Samadhi Mandir, Dwarkamai, and other spiritual landmarks according to visiting schedules."
    },
    {
      title: "Shri Renuka Mata Mandir Sonai",
      description:
        "Extend your Shirdi pilgrimage with a visit to Shri Renuka Mata Mandir in Sonai. Arrange personalised private cab transportation covering Shirdi, Sonai, and Shani Shingnapur for a memorable family religious journey according to temple schedules and travel duration."
    }
  ],

  services: [
    {
      name: "Pune to Shirdi Cab",
      description:
        "Begin your Shri Sai Baba darshan journey with comfortable private cab transportation from Pune to Shirdi. Pune Taxi Service offers suitable sedan, Ertiga, and Innova Crysta rental enquiries for family pilgrimages, one-way transfers, and customised round-trip journeys."
    },
    {
      name: "Pune to Shirdi Cab Service",
      description:
        "Arrange personalised chauffeur-driven transportation from Pune to Shirdi for religious visits, family pilgrimages, and spiritual holidays. Choose suitable vehicle categories according to passenger requirements, luggage capacity, preferred pickup location, temple visiting schedules, and flexible return transportation arrangements."
    },
    {
      name: "Pune to Shirdi Taxi",
      description:
        "Travel comfortably to the sacred town of Shirdi with a private taxi from Pune. Plan convenient doorstep pickup arrangements, temple darshan visits, accommodation transfers, and nearby religious sightseeing according to passenger requirements and preferred departure schedules."
    },
    {
      name: "Pune to Shirdi Taxi Service",
      description:
        "Experience personalised taxi transportation for your upcoming Shri Sai Baba pilgrimage with Pune Taxi Service. Arrange suitable vehicles for individual devotees, families, senior citizens, and small travel groups according to seating requirements, journey duration, and rental preferences."
    },
    {
      name: "Pune to Shirdi Cab Booking",
      description:
        "Organise your upcoming Shirdi pilgrimage through advance cab booking from Pune. Share your pickup address, travel dates, passenger count, preferred vehicle category, and return itinerary to discuss suitable transportation availability and personalised pilgrimage rental quotations."
    },
    {
      name: "Pune to Shirdi Taxi Booking",
      description:
        "Book suitable private taxi transportation for a comfortable religious journey from Pune to Shirdi. Customers can arrange personalised departure schedules, convenient pickup locations, planned rest breaks, temple visits, and flexible return transportation according to their pilgrimage requirements."
    },
    {
      name: "Pune Airport to Shirdi Cab",
      description:
        "Continue your spiritual journey directly from Pune Airport to Shirdi with private chauffeur-driven cab transportation. Arrange suitable sedan, Ertiga, or Innova Crysta vehicles according to flight arrival schedules, passenger requirements, luggage capacity, and preferred accommodation destinations."
    },
    {
      name: "Pune Airport to Shirdi Taxi",
      description:
        "Enjoy convenient onward transportation from Pune Airport to Shri Sai Baba Temple in Shirdi. Pune Taxi Service supports advance airport taxi enquiries based on flight details, arrival timing, passenger count, baggage requirements, and suitable vehicle availability."
    },
    {
      name: "Pune Airport to Shirdi Cab Service",
      description:
        "Arrange personalised airport pickup and direct cab transportation from Pune Airport to Shirdi for family pilgrimages and religious journeys. Choose suitable vehicle categories according to passenger seating requirements, luggage capacity, accommodation transfers, and preferred temple darshan schedules."
    },
    {
      name: "Pune Airport to Shirdi Taxi Service",
      description:
        "Connect your flight arrival with comfortable private taxi transportation to Shirdi. Customers can discuss airport pickup coordination, suitable vehicle availability, planned rest stops, hotel transfers, temple visiting requirements, and detailed transportation quotations with Pune Taxi Service."
    },
    {
      name: "Pune Airport to Shirdi Cab Booking",
      description:
        "Reserve suitable airport transportation in advance for your upcoming Shirdi pilgrimage. Provide your flight number, arrival date, passenger count, luggage requirements, preferred vehicle category, and Shirdi destination address to discuss personalised cab booking arrangements."
    },
    {
      name: "Pune to Shirdi One Way Cab",
      description:
        "Choose convenient single-direction cab transportation from Pune to Shirdi when return travel is not required. Arrange suitable doorstep pickups and direct destination transfers for individual devotees, families, and tourists according to vehicle availability and one-way rental quotations."
    },
    {
      name: "Pune to Shirdi Round Trip Cab",
      description:
        "Plan complete onward and return transportation for your Shri Sai Baba darshan journey with a Pune to Shirdi round-trip cab. Include nearby pilgrimage destinations, accommodation transfers, flexible temple visiting schedules, and personalised return arrangements according to your itinerary."
    },
    {
      name: "Pune to Shirdi Cab Fare",
      description:
        "Request a detailed Pune to Shirdi cab fare quotation according to your preferred vehicle category and travel requirements. Rental charges may depend on journey distance, travel duration, one-way or round-trip arrangements, highway tolls, parking charges, and driver allowances."
    },
    {
      name: "Pune Airport to Shirdi Taxi Fare",
      description:
        "Understand your airport transfer expenses before confirming private taxi transportation from Pune Airport to Shirdi. Compare suitable sedan, Ertiga, and Innova Crysta rental quotations according to passenger requirements, luggage capacity, pickup timing, and applicable additional transportation charges."
    },
    {
      name: "Cheapest Cab from Pune to Shirdi",
      description:
        "Explore economical private cab rental options for your upcoming Shirdi pilgrimage from Pune. Compare suitable sedan transportation, journey distance, passenger requirements, one-way and round-trip quotations, and applicable travel expenses to select arrangements that match your preferred budget."
    },
    {
      name: "Best Cab Service from Pune to Shirdi",
      description:
        "Choose suitable Shirdi pilgrimage transportation by considering vehicle comfort, seating capacity, driver credentials, pickup convenience, travel flexibility, and rental quotations. Pune Taxi Service helps customers discuss personalised private cab arrangements according to family requirements and temple visiting schedules."
    },
    {
      name: "Pune to Shirdi Innova Crysta Cab",
      description:
        "Experience spacious private transportation from Pune to Shirdi with Toyota Innova Crysta. Suitable for families, senior citizens, and small pilgrimage groups, customers can arrange comfortable seating, luggage accommodation, personalised pickup schedules, and flexible temple sightseeing transportation."
    },
    {
      name: "Pune to Shirdi Ertiga Cab",
      description:
        "Arrange comfortable family transportation to Shirdi with a Maruti Suzuki Ertiga cab from Pune. Plan Shri Sai Baba darshan, nearby religious sightseeing, accommodation transfers, and return journeys according to passenger seating requirements, luggage capacity, and vehicle availability."
    },
    {
      name: "Pune to Shirdi Sedan Cab",
      description:
        "Choose economical sedan transportation for your upcoming Pune to Shirdi religious journey. Swift Dzire, Hyundai Aura, Honda Amaze, and Hyundai Xcent provide practical private cab options for individual devotees, couples, and small families according to availability."
    },
    {
      name: "Pune to Shirdi AC Cab Service",
      description:
        "Enjoy comfortable air-conditioned private cab transportation from Pune to Shirdi for family pilgrimages and spiritual journeys. Customers can enquire about suitable AC sedan, Ertiga, and Innova Crysta vehicles according to passenger requirements, luggage capacity, and travel duration."
    },
    {
      name: "Pune to Shirdi Online Cab Booking",
      description:
        "Simplify your pilgrimage transportation planning with online Pune to Shirdi cab booking enquiries. Share your travel dates, pickup location, passenger count, preferred vehicle, temple visiting requirements, and return schedule to discuss suitable private transportation arrangements."
    },
    {
      name: "Pune to Shirdi Sai Baba Darshan Cab",
      description:
        "Begin a memorable spiritual journey to Shri Sai Baba Samadhi Mandir with dedicated private cab transportation from Pune. Arrange suitable family travel covering Dwarkamai, Chavadi, Gurusthan, Lendi Baug, and other nearby religious attractions according to temple schedules."
    },
    {
      name: "Pune to Shirdi and Shani Shingnapur Cab",
      description:
        "Combine two prominent Maharashtra pilgrimage destinations with a customised private cab journey from Pune. Visit Shri Sai Baba Temple in Shirdi and Shri Shani Dev Temple in Shani Shingnapur with flexible sightseeing schedules and suitable family transportation."
    },
    {
      name: "Pune to Shirdi Darshan Tour Package",
      description:
        "Plan a personalised Shirdi darshan transportation package covering prominent religious landmarks and nearby pilgrimage destinations. Pune Taxi Service supports suitable vehicle rental enquiries for temple visits, accommodation transfers, planned rest breaks, and flexible round-trip travel arrangements."
    },
    {
      name: "Pune to Shirdi Innova Crysta Cab",
      description:
        "Make your family pilgrimage more comfortable with premium Innova Crysta transportation from Pune to Shirdi. Arrange spacious private travel for senior citizens, children, and devotees with personalised departure schedules, planned rest stops, and convenient temple transfer arrangements."
    },
    {
      name: "Pune to Shirdi Innova Crysta Taxi",
      description:
        "Choose a chauffeur-driven Toyota Innova Crysta taxi for comfortable long-distance religious transportation from Pune to Shirdi. Customers can discuss suitable seating configurations, luggage requirements, pickup locations, temple visits, and personalised rental quotations according to their travel itinerary."
    },
    {
      name: "Pune to Shirdi Innova Crysta Cab Service",
      description:
        "Experience premium private cab transportation for Shri Sai Baba darshan with Innova Crysta rental arrangements from Pune Taxi Service. Plan comfortable family pilgrimages, hotel transfers, nearby religious sightseeing, and flexible return transportation according to passenger requirements."
    },
    {
      name: "Pune to Shirdi Innova Crysta Cab Booking",
      description:
        "Reserve suitable Innova Crysta transportation in advance for your upcoming Shirdi pilgrimage. Provide your preferred pickup address, travel dates, passenger count, luggage requirements, planned religious destinations, and return schedule to discuss vehicle availability and rental arrangements."
    },
    {
      name: "Pune to Shirdi Innova Crysta on Rent",
      description:
        "Hire a spacious Toyota Innova Crysta for your religious journey from Pune to Shirdi. Suitable for family vacations, senior citizen pilgrimages, and small-group temple visits, customers can arrange personalised sightseeing schedules and flexible one-way or round-trip transportation."
    },
    {
      name: "Pune to Shirdi Innova Crysta Hire",
      description:
        "Enjoy personalised chauffeur-driven Innova Crysta hire for comfortable spiritual journeys from Pune. Arrange suitable transportation covering Shri Sai Baba Temple, Dwarkamai, Chavadi, Shani Shingnapur, and other nearby religious destinations according to your preferred pilgrimage itinerary."
    },
    {
      name: "Pune to Shirdi Innova Crysta Rental",
      description:
        "Explore flexible Innova Crysta rental arrangements for single-day and multi-day Shirdi pilgrimage journeys. Pune Taxi Service supports suitable vehicle enquiries based on passenger count, luggage capacity, accommodation plans, temple visiting schedules, rental duration, and return transportation requirements."
    },
    {
      name: "Pune to Shirdi Innova Crysta Taxi Service",
      description:
        "Arrange spacious private taxi transportation from Pune to Shirdi with Toyota Innova Crysta. Choose suitable family travel arrangements for Shri Sai Baba darshan, accommodation transfers, religious sightseeing, and extended pilgrimage journeys according to vehicle availability."
    },
    {
      name: "Pune to Shirdi Innova Crysta Taxi Booking",
      description:
        "Organise your premium Shirdi pilgrimage transportation through advance Innova Crysta taxi booking. Customers can discuss preferred departure timing, doorstep pickup locations, passenger seating requirements, luggage capacity, planned temple visits, and personalised return travel arrangements."
    },
    {
      name: "Pune to Shirdi Innova Crysta Cab Fare",
      description:
        "Request a detailed Innova Crysta cab fare quotation for your upcoming Pune to Shirdi journey. Rental charges may depend on total travel distance, journey duration, vehicle configuration, sightseeing requirements, highway tolls, parking fees, and applicable driver allowances."
    },
    {
      name: "Pune Airport to Shirdi Innova Crysta Cab",
      description:
        "Travel comfortably from Pune Airport to Shirdi with spacious Toyota Innova Crysta transportation. Suitable for families, senior citizens, and devotees carrying additional luggage, customers can arrange personalised airport pickups and direct transfers according to flight arrival schedules."
    },
    {
      name: "Pune Airport to Shirdi Innova Crysta Taxi",
      description:
        "Connect your flight journey with premium private Innova Crysta taxi transportation to Shirdi. Discuss suitable airport pickup coordination, passenger seating arrangements, baggage requirements, accommodation destinations, planned rest breaks, and applicable rental quotations before confirming your journey."
    },
    {
      name: "Pune Airport to Shirdi Innova Crysta Cab Booking",
      description:
        "Arrange advance Innova Crysta cab booking for direct transportation from Pune Airport to Shirdi. Share your flight details, arrival date, passenger count, luggage requirements, destination address, and preferred vehicle configuration to discuss suitable airport transfer arrangements."
    },
    {
      name: "Pune to Shirdi Innova Crysta One Way Cab",
      description:
        "Choose spacious single-direction Innova Crysta transportation from Pune to Shirdi without requiring a return journey. Arrange convenient residential, hotel, railway station, or airport pickups according to passenger requirements, luggage capacity, vehicle availability, and applicable one-way rental quotations."
    },
    {
      name: "Pune to Shirdi Innova Crysta Round Trip Cab",
      description:
        "Plan comfortable onward and return transportation for your Shirdi pilgrimage with an Innova Crysta round-trip cab. Include temple darshan, nearby religious sightseeing, accommodation transfers, flexible rest breaks, and personalised return schedules according to your family's travel requirements."
    },
    {
      name: "Pune to Shirdi 7 Seater Innova Crysta Cab",
      description:
        "Choose a suitable seven-seat Toyota Innova Crysta configuration for comfortable family pilgrimage transportation from Pune to Shirdi. Confirm passenger seating capacity excluding the driver, luggage arrangements, vehicle availability, and personalised rental requirements before finalising your religious journey."
    },
    {
      name: "Best Innova Crysta Cab from Pune to Shirdi",
      description:
        "Select suitable premium Innova Crysta transportation for your Shirdi pilgrimage by considering vehicle condition, passenger comfort, seating configurations, luggage capacity, driver credentials, and rental quotations. Pune Taxi Service supports personalised transportation enquiries according to your family's requirements."
    },
    {
      name: "Affordable Innova Crysta Cab from Pune to Shirdi",
      description:
        "Enjoy spacious Innova Crysta transportation for your Shirdi pilgrimage while planning according to a suitable travel budget. Compare personalised rental quotations based on journey distance, travel duration, passenger requirements, planned religious destinations, and applicable additional transportation expenses."
    },
    {
      name: "Pune to Shirdi Innova Crysta Online Cab Booking",
      description:
        "Simplify premium pilgrimage transportation planning with online Innova Crysta cab booking from Pune to Shirdi. Provide your pickup location, travel dates, passenger count, luggage requirements, preferred seating configuration, and return itinerary to discuss suitable rental arrangements."
    },
    {
      name: "Pune to Shirdi Sai Baba Darshan Innova Crysta Cab",
      description:
        "Experience a comfortable Shri Sai Baba darshan journey with spacious Innova Crysta transportation from Pune. Arrange personalised family travel covering Samadhi Mandir, Dwarkamai, Chavadi, Gurusthan, and other nearby religious attractions according to your preferred pilgrimage schedule."
    },
    {
      name: "Pune to Shirdi and Shani Shingnapur Innova Crysta Cab",
      description:
        "Visit Shri Sai Baba Temple and Shri Shani Dev Temple with comfortable Innova Crysta transportation from Pune. Plan a customised family pilgrimage covering Shirdi and Shani Shingnapur with flexible departure arrangements, planned rest breaks, and personalised return schedules."
    },
    {
      name: "Pune to Shirdi Innova Crysta Tour Package",
      description:
        "Explore customised Innova Crysta transportation packages for single-day or extended Shirdi pilgrimage journeys. Arrange suitable temple transfers, religious sightseeing, accommodation pickups, nearby pilgrimage visits, and flexible return transportation according to passenger requirements and preferred rental duration."
    },
    {
      name: "Pimpri Chinchwad to Shirdi Innova Crysta Cab",
      description:
        "Arrange comfortable Innova Crysta transportation from Pimpri Chinchwad to Shirdi for family pilgrimages and religious journeys. Choose suitable doorstep pickups from Pimpri, Chinchwad, Akurdi, Nigdi, Ravet, Bhosari, Wakad, and surrounding locations according to vehicle availability."
    },
    {
      name: "PCMC to Shirdi Innova Crysta Cab Service",
      description:
        "Begin your Shri Sai Baba pilgrimage directly from PCMC with premium Innova Crysta cab transportation. Pune Taxi Service supports personalised family travel arrangements covering Shirdi, Shani Shingnapur, nearby religious attractions, accommodation transfers, and flexible round-trip transportation."
    }
  ],

  tableData: [
    ["Pune to Shirdi Cab"],
    ["Pune to Shirdi Cab Service"],
    ["Pune to Shirdi Taxi"],
    ["Pune to Shirdi Taxi Service"],
    ["Pune to Shirdi Cab Booking"],
    ["Pune to Shirdi Taxi Booking"],
    ["Pune Airport to Shirdi Cab"],
    ["Pune Airport to Shirdi Taxi"],
    ["Pune Airport to Shirdi Cab Service"],
    ["Pune Airport to Shirdi Taxi Service"],
    ["Pune Airport to Shirdi Cab Booking"],
    ["Pune to Shirdi One Way Cab"],
    ["Pune to Shirdi Round Trip Cab"],
    ["Pune to Shirdi Cab Fare"],
    ["Pune Airport to Shirdi Taxi Fare"],
    ["Cheapest Cab from Pune to Shirdi"],
    ["Best Cab Service from Pune to Shirdi"],
    ["Pune to Shirdi Innova Crysta Cab"],
    ["Pune to Shirdi Ertiga Cab"],
    ["Pune to Shirdi Sedan Cab"],
    ["Pune to Shirdi AC Cab Service"],
    ["Pune to Shirdi Online Cab Booking"],
    ["Pune to Shirdi Sai Baba Darshan Cab"],
    ["Pune to Shirdi and Shani Shingnapur Cab"],
    ["Pune to Shirdi Darshan Tour Package"],
    ["Pune to Shirdi Innova Crysta Cab"],
    ["Pune to Shirdi Innova Crysta Taxi"],
    ["Pune to Shirdi Innova Crysta Cab Service"],
    ["Pune to Shirdi Innova Crysta Cab Booking"],
    ["Pune to Shirdi Innova Crysta on Rent"],
    ["Pune to Shirdi Innova Crysta Hire"],
    ["Pune to Shirdi Innova Crysta Rental"],
    ["Pune to Shirdi Innova Crysta Taxi Service"],
    ["Pune to Shirdi Innova Crysta Taxi Booking"],
    ["Pune to Shirdi Innova Crysta Cab Fare"],
    ["Pune Airport to Shirdi Innova Crysta Cab"],
    ["Pune Airport to Shirdi Innova Crysta Taxi"],
    ["Pune Airport to Shirdi Innova Crysta Cab Booking"],
    ["Pune to Shirdi Innova Crysta One Way Cab"],
    ["Pune to Shirdi Innova Crysta Round Trip Cab"],
    ["Pune to Shirdi 7 Seater Innova Crysta Cab"],
    ["Best Innova Crysta Cab from Pune to Shirdi"],
    ["Affordable Innova Crysta Cab from Pune to Shirdi"],
    ["Pune to Shirdi Innova Crysta Online Cab Booking"],
    ["Pune to Shirdi Sai Baba Darshan Innova Crysta Cab"],
    ["Pune to Shirdi and Shani Shingnapur Innova Crysta Cab"],
    ["Pune to Shirdi Innova Crysta Tour Package"],
    ["Pimpri Chinchwad to Shirdi Innova Crysta Cab"],
    ["PCMC to Shirdi Innova Crysta Cab Service"]
  ],

  whychoose: [
    {
      WhyChooseheading: "Comfortable Pune To Shirdi Cab Service For Sai Baba Devotees",
      WhyChoosedescription:
        "Make your spiritual journey to Shri Sai Baba Samadhi Mandir comfortable with personalised private cab transportation from Pune Taxi Service. We support suitable transportation enquiries for individual devotees, families, senior citizens, and small pilgrimage groups travelling from Pune to Shirdi. Customers can discuss preferred departure schedules, doorstep pickup locations, passenger seating requirements, planned rest breaks, temple visiting arrangements, and flexible return transportation according to their religious itinerary and individual comfort preferences."
    },
    {
      WhyChooseheading: "Premium Innova Crysta Cab For Shirdi Family Pilgrimage",
      WhyChoosedescription:
        "Toyota Innova Crysta provides a spacious transportation option for families and small groups planning a comfortable religious journey from Pune to Shirdi. Pune Taxi Service supports customised Innova Crysta rental enquiries for senior citizens, children, devotees, and passengers requiring additional luggage space. Customers can discuss suitable seating configurations, air-conditioning, vehicle availability, accommodation transfers, planned rest stops, temple sightseeing requirements, and flexible rental duration to organise a personalised family pilgrimage."
    },
    {
      WhyChooseheading: "Multiple Sedan Ertiga And Innova Crysta Cab Rental Options",
      WhyChoosedescription:
        "Choose a suitable private vehicle according to your passenger requirements, luggage capacity, comfort preferences, and pilgrimage budget. Pune Taxi Service supports enquiries for economical Swift Dzire, Hyundai Aura, Honda Amaze, and Hyundai Xcent sedans, spacious Maruti Suzuki Ertiga and Kia Carens vehicles, and premium Toyota Innova Crysta rentals according to availability. Compare suitable seating arrangements, vehicle categories, rental duration, and detailed fare quotations before confirming transportation for your upcoming Shirdi pilgrimage."
    },
    {
      WhyChooseheading: "Direct Pune Airport To Shirdi Cab Pickup And Drop Service",
      WhyChoosedescription:
        "Continue your pilgrimage conveniently after arriving at Pune Airport with personalised private cab transportation to Shirdi. Pune Taxi Service supports advance airport transfer enquiries for individual devotees, families, senior citizens, and passengers carrying additional luggage. Share your flight number, arrival schedule, passenger count, baggage requirements, preferred vehicle category, and Shirdi destination address to discuss suitable airport pickup coordination, vehicle availability, planned rest breaks, and detailed transportation quotations."
    },
    {
      WhyChooseheading: "Customised Shirdi And Shani Shingnapur Darshan Tour Packages",
      WhyChoosedescription:
        "Explore two prominent spiritual destinations in Maharashtra through personalised private cab transportation from Pune. Plan Shri Sai Baba darshan at Samadhi Mandir, visits to Dwarkamai, Chavadi, Gurusthan, and Lendi Baug, followed by a pilgrimage to Shri Shani Dev Temple at Shani Shingnapur. Pune Taxi Service supports customised transportation enquiries according to temple schedules, family requirements, preferred sightseeing destinations, accommodation arrangements, journey duration, and flexible return transportation."
    },
    {
      WhyChooseheading: "Flexible One Way And Round Trip Shirdi Cab Booking",
      WhyChoosedescription:
        "Select suitable transportation arrangements according to the purpose and duration of your upcoming Shirdi pilgrimage. Pune Taxi Service supports enquiries for one-way cab transfers, same-day return journeys, overnight pilgrimage transportation, and extended multi-destination religious tours. Customers can arrange suitable sedan, Ertiga, or Innova Crysta vehicles according to passenger count, luggage requirements, temple visiting schedules, accommodation plans, preferred departure timing, and personalised return travel requirements."
    },
    {
      WhyChooseheading: "Affordable Pune To Shirdi Cab Fare And Detailed Rental Quotations",
      WhyChoosedescription:
        "Plan your pilgrimage transportation expenses in advance with detailed Pune to Shirdi cab fare enquiries. Rental quotations may depend on vehicle category, journey distance, travel duration, pickup location, sightseeing requirements, and selected one-way or round-trip arrangements. Pune Taxi Service helps customers discuss applicable highway tolls, parking charges, driver allowances, additional kilometres, waiting requirements, and other transportation expenses. Compare suitable economical sedan and premium Innova Crysta rental quotations according to your preferred pilgrimage budget."
    },
    {
      WhyChooseheading: "Easy Online Shirdi Cab Booking Across Pune And Pimpri Chinchwad",
      WhyChoosedescription:
        "Organise your upcoming Shri Sai Baba darshan journey through convenient advance online cab booking enquiries with Pune Taxi Service. Arrange suitable doorstep pickups from Hinjewadi, Wakad, Baner, Kharadi, Hadapsar, Viman Nagar, Kothrud, Pimpri, Chinchwad, Akurdi, Nigdi, Ravet, Bhosari, and surrounding locations. Share your pickup address, travel dates, passenger count, preferred vehicle category, luggage requirements, planned religious destinations, and return itinerary to discuss suitable transportation availability and personalised rental arrangements."
    }
  ]
};



const faqData = [
  {
    question: "How can I book a Pune to Shirdi Cab with Pune Taxi Service?",
    answer: "Begin your spiritual journey to Shri Sai Baba Temple with a personalised cab rental from Pune Taxi Service. Share your departure date, pickup address, passenger count, preferred vehicle, and expected return schedule to enquire about suitable transportation. Customers can discuss same-day darshan trips, overnight stays, one-way transfers, customised pilgrimage packages, and estimated rental charges before confirming their reservation."
  },
  {
    question: "What is the fare for a Pune to Shirdi Cab?",
    answer: "Pune to Shirdi taxi fares depend on the selected vehicle category, total travelling distance, rental duration, and additional sightseeing requirements. Sedan rentals may be economical for smaller families, while SUVs can accommodate larger passenger groups. Contact Pune Taxi Service for an estimated quotation covering rental charges, highway tolls, parking expenses, driver allowances, and applicable additional transportation costs."
  },
  {
    question: "What is the distance and travel time from Pune to Shirdi by cab?",
    answer: "The road distance from Pune to Shirdi is approximately 185 to 210 kilometres, depending on the pickup location and selected route. The journey generally takes around four to five hours, subject to traffic conditions, road accessibility, and refreshment breaks. Pune Taxi Service can discuss suitable departure timings and travel schedules according to your preferred Sai Baba darshan arrangements."
  },
  {
    question: "Which cars are available for Pune to Shirdi Cab Booking?",
    answer: "Devotees can choose from various vehicle categories according to their passenger count and travel preferences. Cab rental enquiries may include Swift Dzire, Hyundai Aura, Hyundai Xcent, Honda Amaze, Maruti Suzuki Ertiga, Kia Carens, Toyota Innova Crysta, Tempo Traveller, and Force Urbania. Pune Taxi Service can discuss vehicle availability, seating capacity, luggage accommodation, and estimated pilgrimage transportation charges."
  },
  {
    question: "Can I book a Pune to Shirdi Cab for a same-day return trip?",
    answer: "A same-day Shirdi darshan trip is a convenient option for devotees who prefer returning to Pune without an overnight stay. An early morning departure may provide sufficient time for temple visits, meals, and local sightseeing, depending on darshan queues and traffic conditions. Pune Taxi Service can discuss suitable round-trip schedules, vehicle categories, waiting arrangements, and estimated same-day rental expenses."
  },
  {
    question: "Can I visit Shani Shingnapur with a Pune to Shirdi taxi package?",
    answer: "Combine your Sai Baba pilgrimage with a visit to the famous Shani Shingnapur Temple by arranging a customised cab itinerary. Devotees can also explore Shri Sai Baba Samadhi Mandir, Dwarkamai, Chavadi, Gurusthan, and Sai Heritage Village in Shirdi. Pune Taxi Service can discuss additional sightseeing stops, temple visit schedules, route adjustments, and estimated combined pilgrimage package charges."
  },
  {
    question: "Is a one-way cab from Pune to Shirdi available?",
    answer: "Passengers planning an extended stay in Shirdi or continuing their journey towards Nashik, Kopargaon, or Chhatrapati Sambhajinagar can enquire about one-way cab transportation. Provide your preferred boarding location, destination address, travel date, and passenger details to Pune Taxi Service. Suitable vehicle categories, direct hotel transfers, departure schedules, and estimated one-way rental fares can be discussed before booking."
  },
  {
    question: "Can I book a Pune to Shirdi Cab from Pune Airport and Pimpri-Chinchwad?",
    answer: "Shirdi cab pickup enquiries can cover Pune Airport, Pune Railway Station, Shivajinagar, Vishrantwadi, Yerawada, Kharadi, Viman Nagar, Hadapsar, and Wagholi. Devotees residing in Pimpri-Chinchwad can also discuss doorstep pickups from Nigdi, Chinchwad, Bhosari, Moshi, Charholi, Wakad, and Ravet. Pune Taxi Service can coordinate pickup requirements according to your preferred departure location and pilgrimage schedule."
  },
  {
    question: "Can I combine Shirdi Darshan with Trimbakeshwar and Grishneshwar Jyotirlinga visits?",
    answer: "Make your spiritual journey more memorable by including Trimbakeshwar Jyotirlinga, Grishneshwar Jyotirlinga, Shani Shingnapur, and Shirdi Sai Baba Temple in a customised multi-day pilgrimage itinerary. Additional destinations may include Panchavati, Ellora Caves, and other religious attractions. Pune Taxi Service can discuss suitable vehicle rentals, overnight destinations, temple visit schedules, route planning, and estimated multi-destination tour expenses."
  },
  {
    question: "Why should I choose Pune Taxi Service for Pune to Shirdi Cab Booking?",
    answer: "A well-planned pilgrimage allows devotees to focus on their spiritual experience while managing transportation conveniently. Pune Taxi Service helps passengers explore personalised cab arrangements for Sai Baba darshan, family religious tours, senior citizen travel, and group pilgrimages. Customers can discuss comfortable vehicle categories, flexible departure schedules, doorstep pickup arrangements, customised temple routes, and estimated rental quotations according to their travel requirements."
  }
];

const testimonials = [
  {
    id: 1,
    name: "Mr. Milind Kumbhar",
    feedback: "Our family was planning a same-day Sai Baba darshan trip and searching for a Pune to Shirdi Cab. Pune Taxi Service provided helpful information about Innova Crysta rental options, early morning departure schedules, temple sightseeing arrangements, and estimated round-trip expenses. Their guidance helped us prepare a convenient pilgrimage itinerary for our family, including our elderly parents.",
    rating: 5
  },
  {
    id: 2,
    name: "Mrs. Vaidehi Bhalerao",
    feedback: "We wanted to visit Shirdi Sai Baba Temple and Shani Shingnapur during our weekend holiday. Pune Taxi Service explained suitable Ertiga rental arrangements, doorstep pickup schedules, luggage accommodation, and estimated pilgrimage package charges. Their communication helped us organise our religious journey according to our preferred darshan timings, travel budget, and family requirements.",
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
  "name": "Pune to Shirdi Cab",
  "image": "https://www.punetaxiservices.com/assets/images/pune-to-shirdi-cab.webp",
  "description": "Experience a peaceful pilgrimage to the sacred town of Shirdi with Pune to Shirdi Cab from Pune Taxi Service. Our Sai Baba Darshan Tour Package from Pune is designed for devotees, families, senior citizens and groups planning comfortable religious journeys. Pune to Shirdi Cab Service offers chauffeur-driven transportation with vehicle options such as Swift Dzire, Hyundai Aura, Hyundai Xcent, Ertiga, Kia Carens, Toyota Rumion and Innova Crysta according to availability and passenger requirements. Customers choosing Pune to Shirdi Taxi Service can visit Shri Sai Baba Samadhi Mandir, Dwarkamai, Chavadi, Gurusthan, Lendi Baug and other spiritual attractions in Shirdi. Pune to Shirdi Cab Booking accommodates same-day return journeys, overnight stays and customized pilgrimage itineraries. Passengers arriving by flight can arrange Pune Airport to Shirdi Cab for direct transportation from the airport to their preferred hotel or temple destination. Pune Airport to Shirdi Taxi Service is suitable for devotees travelling from different cities and requiring convenient airport pickup arrangements. Customers can also include Shani Shingnapur, Shree Renuka Mata Temple and other nearby religious destinations in their customized travel itinerary. Pune to Shirdi One Way Cab is convenient for passengers requiring a single destination transfer, while Pune to Shirdi Round Trip Cab offers flexibility for return journeys and additional temple visits. Travellers searching for Cheap Pune to Shirdi Cab or Affordable Pune to Shirdi Taxi can compare available vehicle options according to their budget and comfort preferences. Pickup arrangements can be made from Pune Airport, Pune Railway Station, hotels, residential societies and locations across Hinjawadi, Wakad, Baner, Kharadi, Hadapsar and Pimpri Chinchwad. Customers interested in Pune to Shirdi Cab Fare can share their travel date, pickup address, passenger count and preferred temple visits to receive a customized quotation. Final rental charges depend on vehicle selection, travel distance, trip duration, route, tolls, parking and applicable driver charges.",
  "brand": {
    "@type": "Brand",
    "name": "Pune Taxi Service"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "28739"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://www.punetaxiservices.com/pune-to-shirdi-cab"
  }
};







  return (
    <div>

<Helmet>
  <title>Pune to Shirdi Cab | Sai Baba Darshan Tour Package from Pune | +91 9552525757</title>

  <meta
    name="description"
    content="Book Pune to Shirdi Cab with Pune Taxi Service. Sai Baba Darshan Tour Package from Pune with airport pickup, one-way cabs and round trip taxi services."
  />

  <meta
    name="keywords"
    content="Pune to Shirdi Cab, Sai Baba Darshan Tour Package from Pune, Pune to Shirdi Cab Service, Pune to Shirdi Taxi, Pune to Shirdi Taxi Service, Pune to Shirdi Cab Booking, Pune to Shirdi Taxi Booking, Pune Airport to Shirdi Cab, Pune Airport to Shirdi Taxi, Pune Airport to Shirdi Cab Service, Pune Airport to Shirdi Taxi Service, Pune Airport to Shirdi Cab Booking, Pune to Shirdi One Way Cab, Pune to Shirdi Round Trip Cab, Pune to Shirdi Car Rental, Pune to Shirdi Cab Hire, Pune to Shirdi Taxi Hire, Pune to Shirdi Outstation Cab, Pune to Shirdi Private Taxi, Pune to Shirdi AC Cab, Pune to Shirdi Luxury Cab, Best Pune to Shirdi Cab Service, Cheap Pune to Shirdi Cab, Affordable Pune to Shirdi Taxi, Online Pune to Shirdi Cab Booking, 24 Hours Pune to Shirdi Cab Service, Pune to Shirdi Sedan Cab, Pune to Shirdi Swift Dzire Cab, Pune to Shirdi Hyundai Aura Cab, Pune to Shirdi Hyundai Xcent Cab, Pune to Shirdi Ertiga Cab, Pune to Shirdi Kia Carens Cab, Pune to Shirdi Toyota Rumion Cab, Pune to Shirdi Innova Crysta Cab, Pune to Shirdi SUV Cab, Pune to Shirdi Cab with Driver, Pune to Shirdi Family Tour Package, Pune to Shirdi Darshan Cab, Pune to Sai Baba Temple Cab, Pune to Shirdi One Day Tour Package, Pune to Shirdi Two Days Tour Package, Pune to Shirdi Shani Shingnapur Cab, Pune to Shirdi Shani Shingnapur Tour Package, Pune Railway Station to Shirdi Cab, Pimpri Chinchwad to Shirdi Cab, PCMC to Shirdi Taxi Service, Hinjawadi to Shirdi Cab, Wakad to Shirdi Cab, Baner to Shirdi Cab, Kharadi to Shirdi Cab, Hadapsar to Shirdi Cab, Pune to Shirdi Cab Fare, Pune to Shirdi Taxi Fare, Pune to Shirdi One Way Cab Fare, Pune to Shirdi Round Trip Cab Fare, Pune Airport to Shirdi Taxi Fare, Pune to Shirdi Car Rental Price, Pune to Shirdi Cab Charges Per KM, Pune to Shirdi Tour Package Cost, Customized Shirdi Darshan Package from Pune"
  />

  <link
    rel="canonical"
    href="https://www.punetaxiservices.com/pune-to-shirdi-cab"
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
              <img src='/images/keyword/24.jpg' alt='img' className='img-fluid' />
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

export default Punetoshirdicabs;