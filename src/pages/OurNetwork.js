
import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./OurNetwork.css";

const WHATSAPP_NUMBER = "919552525757";

const networkLocations = [
  {
    id: 1,
    name: "Pune",
    title: "Pune Local & Outstation Cabs",
    position: [18.5204, 73.8567],
    icon: "fas fa-city",
    category: "LOCAL & OUTSTATION",
    description:
      "Convenient cab services for Pune local travel, airport transfers, corporate journeys and outstation trips.",
    zoom: 10,
  },
  {
    id: 2,
    name: "Mumbai",
    title: "Mumbai Outstation Cab Service",
    position: [19.076, 72.8777],
    icon: "fas fa-car-side",
    category: "OUTSTATION TRAVEL",
    description:
      "Explore comfortable outstation cab options from Mumbai for family holidays, business trips and weekend journeys.",
    zoom: 10,
  },
  {
    id: 3,
    name: "Mumbai - Pune - Mumbai",
    title: "Mumbai Pune Mumbai Cab Service",
    position: [18.7606, 73.4089],
    icon: "fas fa-exchange-alt",
    category: "INTERCITY TRAVEL",
    description:
      "Flexible one-way and round-trip cab services between Mumbai and Pune for personal and corporate travel.",
    zoom: 8,
    route: true,
  },
  {
    id: 4,
    name: "Nashik",
    title: "Pune to Nashik Cab Service",
    position: [19.9975, 73.7898],
    icon: "fas fa-route",
    category: "CITY & PILGRIMAGE",
    description:
      "Plan comfortable journeys to Nashik for Trimbakeshwar Darshan, sightseeing, business visits and family tours.",
    zoom: 9,
  },
  {
    id: 5,
    name: "Kolhapur",
    title: "Pune to Kolhapur Cab Service",
    position: [16.705, 74.2433],
    icon: "fas fa-map-marked-alt",
    category: "PILGRIMAGE & LEISURE",
    description:
      "Enjoy convenient cab travel to Kolhapur for Mahalaxmi Temple Darshan, family outings and personal journeys.",
    zoom: 9,
  },
  {
    id: 6,
    name: "Goa",
    title: "Pune to Goa Cab Service",
    position: [15.4909, 73.8278],
    icon: "fas fa-umbrella-beach",
    category: "HOLIDAY TRAVEL",
    description:
      "Discover comfortable outstation cab services to Goa for beach holidays, family vacations and group tours.",
    zoom: 9,
  },
  {
    id: 7,
    name: "Sambhajinagar (Aurangabad)",
    title: "Pune to Sambhajinagar Cab",
    position: [19.8762, 75.3433],
    icon: "fas fa-landmark",
    category: "HERITAGE & TOURISM",
    description:
      "Travel to Chhatrapati Sambhajinagar for Ajanta Ellora sightseeing, Grishneshwar Darshan and business trips.",
    zoom: 9,
  },
  {
    id: 8,
    name: "Mumbai to Pan India",
    title: "Mumbai to Pan India Cab Service",
    position: [22.5, 79.5],
    icon: "fas fa-globe-asia",
    category: "PAN INDIA TRAVEL",
    description:
      "Enquire about long-distance cab services from Mumbai to destinations across India with flexible travel plans.",
    zoom: 5,
    panIndia: true,
  },
];

const punePosition = [18.5204, 73.8567];
const mumbaiPosition = [19.076, 72.8777];

/* CUSTOM MAP MARKER */

const createMarkerIcon = (isActive) =>
  L.divIcon({
    className: "pts-network-custom-marker",
    html: `
      <div class="pts-network-pin ${
        isActive ? "pts-network-pin-active" : ""
      }">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22s8-7.2 8-13a8 8 0 1 0-16 0c0 5.8 8 13 8 13Z"
            fill="currentColor"
          />
          <circle cx="12" cy="9" r="3" fill="white"/>
        </svg>
      </div>
    `,
    iconSize: [38, 45],
    iconAnchor: [19, 42],
    popupAnchor: [0, -40],
  });

const defaultMarker = createMarkerIcon(false);
const activeMarker = createMarkerIcon(true);

/* MAP CONTROLLER */

const MapController = ({ selectedLocation }) => {
  const map = useMap();

  useEffect(() => {
    if (!selectedLocation) {
      map.flyTo([18.1, 74.4], 7, {
        duration: 0.8,
      });
      return;
    }

    if (selectedLocation.route) {
      map.fitBounds(
        [punePosition, mumbaiPosition],
        {
          padding: [65, 65],
          maxZoom: 9,
          animate: true,
        }
      );
      return;
    }

    map.flyTo(
      selectedLocation.position,
      selectedLocation.zoom,
      {
        duration: 0.8,
      }
    );
  }, [selectedLocation, map]);

  return null;
};

/* MAIN COMPONENT */

const OurNetwork = () => {
  const [selectedLocation, setSelectedLocation] =
    useState(null);

  const getBookingLink = (location) => {
    const message = `Hello Pune Taxi Services Team,

I am interested in ${location.title}.

Please share vehicle availability, travel quotation and booking details.

Thank you!`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  const generalBookingLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(
      "Hello Pune Taxi Services Team, I want to book a cab for my upcoming trip. Please share vehicle options and rental charges. Thank you!"
    );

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
            <h3>Our Network</h3>
          </div>
        </div>
      </section>


    <section className="pts-network-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="pts-network-heading">

          <div className="pts-network-subtitle">
            <span />
            CONNECTING CITIES & DESTINATIONS
            <span />
          </div>

         

          <p>
            From Pune and Mumbai to popular destinations
            across Maharashtra, Goa and India, explore
            convenient local and outstation cab services
            with Pune Taxi Services.
          </p>

        </div>

        {/* NETWORK LAYOUT */}

        <div className="pts-network-layout">

          {/* LEFT LOCATION LIST */}

          <div className="pts-network-sidebar">

            <div className="pts-network-sidebar-header">

              <div className="pts-network-sidebar-icon">
                <i className="fas fa-map-marked-alt" />
              </div>

              <div>
                <h3>Explore Our Network</h3>
                <p>Select your travel destination</p>
              </div>

            </div>

            <div className="pts-network-location-list">

              {networkLocations.map((location) => (

                <button
                  type="button"
                  key={location.id}
                  className={`pts-network-location ${
                    selectedLocation?.id === location.id
                      ? "pts-network-location-active"
                      : ""
                  }`}
                  onClick={() =>
                    setSelectedLocation(location)
                  }
                  aria-pressed={
                    selectedLocation?.id === location.id
                  }
                >

                  <span className="pts-network-location-icon">
                    <i
                      className={location.icon}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="pts-network-location-text">

                    <strong>{location.name}</strong>

                    <small>{location.category}</small>

                  </span>

                  <i
                    className="fas fa-chevron-right pts-network-location-arrow"
                    aria-hidden="true"
                  />

                </button>

              ))}

            </div>

            <div className="pts-network-sidebar-footer">

              <button
                type="button"
                className="pts-network-reset"
                onClick={() => setSelectedLocation(null)}
              >
                <i className="fas fa-globe-asia" />
                View Complete Network
              </button>

            </div>

          </div>

          {/* RIGHT INTERACTIVE MAP */}

          <div className="pts-network-map-card">

            <div className="pts-network-map-header">

              <div>

                <span className="pts-network-live-dot" />

                <strong>Our Service Network</strong>

              </div>

              <span className="pts-network-map-label">
                <i className="fas fa-map-marker-alt" />
                Interactive Map
              </span>

            </div>

            <div className="pts-network-map-wrapper">

              <MapContainer
                center={[18.1, 74.4]}
                zoom={7}
                minZoom={4}
                maxZoom={18}
                scrollWheelZoom={false}
                className="pts-network-map"
              >

                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapController
                  selectedLocation={selectedLocation}
                />

                {/* CITY LOCATION MARKERS */}

                {networkLocations
                  .filter(
                    (location) =>
                      !location.route && !location.panIndia
                  )
                  .map((location) => (

                    <Marker
                      key={location.id}
                      position={location.position}
                      icon={
                        selectedLocation?.id === location.id
                          ? activeMarker
                          : defaultMarker
                      }
                      eventHandlers={{
                        click: () =>
                          setSelectedLocation(location),
                      }}
                    >

                      <Popup>

                        <div className="pts-network-popup">

                          <span>{location.category}</span>

                          <h4>{location.name}</h4>

                          <p>{location.description}</p>

                          <a
                            href={getBookingLink(location)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="fab fa-whatsapp" />
                            Book Cab
                          </a>

                        </div>

                      </Popup>

                    </Marker>

                  ))}

                {/* MUMBAI - PUNE CONNECTION */}

                <Polyline
                  positions={[
                    mumbaiPosition,
                    punePosition,
                  ]}
                  pathOptions={{
                    color: "#f36b21",
                    weight: 4,
                    opacity: 0.85,
                    dashArray: "8 10",
                  }}
                />

                {/* OUTSTATION NETWORK CONNECTIONS */}

                {networkLocations
                  .filter(
                    (location) =>
                      [4, 5, 6, 7].includes(location.id)
                  )
                  .map((location) => (

                    <Polyline
                      key={`route-${location.id}`}
                      positions={[
                        punePosition,
                        location.position,
                      ]}
                      pathOptions={{
                        color: "#084c35",
                        weight:
                          selectedLocation?.id === location.id
                            ? 4
                            : 2,
                        opacity: 0.55,
                        dashArray: "6 9",
                      }}
                    />

                  ))}

              </MapContainer>

              {/* MAP LEGEND */}

              <div className="pts-network-map-legend">

                <div>
                  <span className="pts-network-legend-orange" />
                  Mumbai - Pune
                </div>

                <div>
                  <span className="pts-network-legend-green" />
                  Outstation Network
                </div>

              </div>

            </div>

            {/* SELECTED LOCATION INFORMATION */}

            <div className="pts-network-details">

              <div className="pts-network-details-icon">

                <i
                  className={
                    selectedLocation
                      ? selectedLocation.icon
                      : "fas fa-map-marked-alt"
                  }
                />

              </div>

              <div className="pts-network-details-content">

                <span>
                  {selectedLocation
                    ? selectedLocation.category
                    : "PUNE TAXI SERVICES"}
                </span>

                <h3>
                  {selectedLocation
                    ? selectedLocation.title
                    : "Connecting You Across India"}
                </h3>

                <p>
                  {selectedLocation
                    ? selectedLocation.description
                    : "Choose your destination and enquire about suitable cab options for local, intercity and long-distance journeys."}
                </p>

              </div>

              <a
                href={
                  selectedLocation
                    ? getBookingLink(selectedLocation)
                    : generalBookingLink
                }
                target="_blank"
                rel="noopener noreferrer"
                className="pts-network-book-btn"
              >

                <i className="fab fa-whatsapp" />

                Book Now

              </a>

            </div>

          </div>

        </div>

        {/* BOTTOM NETWORK HIGHLIGHTS */}

        <div className="pts-network-highlights">

          <div className="pts-network-highlight">

            <i className="fas fa-city" />

            <div>
              <h4>Pune & Mumbai</h4>
              <p>Local & Intercity Cabs</p>
            </div>

          </div>

          <div className="pts-network-highlight">

            <i className="fas fa-route" />

            <div>
              <h4>Maharashtra & Goa</h4>
              <p>Outstation Travel</p>
            </div>

          </div>

          <div className="pts-network-highlight">

            <i className="fas fa-globe-asia" />

            <div>
              <h4>Pan India Network</h4>
              <p>Long Distance Journeys</p>
            </div>

          </div>

          <a
            href="tel:+919552525757"
            className="pts-network-highlight pts-network-contact"
          >

            <i className="fas fa-phone-alt" />

            <div>
              <h4>+91 9552525757</h4>
              <p>Cab Booking Assistance</p>
            </div>

          </a>

        </div>

        <p className="pts-network-note">
          Map connections illustrate our service network
          and do not represent exact driving routes.
          Vehicle availability is subject to booking confirmation.
        </p>

      </div>
    </section>
    </>
  );
};

export default OurNetwork;
