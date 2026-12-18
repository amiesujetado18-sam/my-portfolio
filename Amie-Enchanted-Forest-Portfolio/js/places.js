
// LEAFLET MAP WITH LOCATION PHOTOS

document.addEventListener("DOMContentLoaded", () => {

    const element = document.getElementById("portfolioMap");

    if (!element || typeof L === "undefined") {
        return;
    }

    // Initialize the map
    const map = L.map("portfolioMap").setView(
        [8.360176, 124.867541],
        14
    );

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);


    // Location information and corresponding photos
    
const places = [
    {
        name: "Northern Bukidnon State College",
        type: "School",
        lat: 8.359881,
        lng: 124.868005,
        image: "nbsc.jpeg"
    },
    {
        
    name: "Manolo Fortich Centennial Plaza",
    type: "Town Plaza",
    lat: 8.367966,
    lng: 124.866250,
    image: "plaza.jpeg"
},
    
    {
        name: "Jollibee - Manolo Fortich",
        type: "Restaurant",
        lat: 8.367378,
        lng: 124.865376,
        image: "jollibee.jpeg"
    },
    {
        name: "Manolo Fortich Municipal Hall",
        type: "Government Office",
        lat: 8.371730,
        lng: 124.856430,
        image: "municipal-hall.jpeg"
    },
    {
        name: "Manolo Fortich Public Market",
        type: "Public Market",
        lat: 8.365710,
        lng: 124.865000,
        image: "public-market.jpeg"
    },
    {
        name: "Manolo Fortich Police Station",
        type: "Police Station",
        lat: 8.369540,
        lng: 124.868060,
        image: "police-station.jpeg"
    },
    {
        name: "Manolo Fortich Fire Station",
        type: "Fire Station",
        lat: 8.369350,
        lng: 124.867950,
        image: "fire-station.jpeg"
    },
    {
        name: "Immaculate Conception Church",
        type: "Church",
        lat: 8.368256,
        lng: 124.865754,
        image: "church.jpeg"
    },
    {
        name: "Manolo Fortich Rural Health Unit",
        type: "Health Center",
        lat: 8.372381,
        lng: 124.856502,
        image: "health-center.jpeg"
    },
    {
        name: "My Home Area",
        type: "Zone 4, Kihare",
        lat: 8.360110997244426,
        lng:  124.86542470420014,
        image: "My Home Area.jpeg"
    }
];



    // Create markers and photo popups
    const group = L.featureGroup();

    places.forEach((place) => {

        const marker = L.marker([
            place.lat,
            place.lng
        ]).addTo(group);

        // Display a photo only when one is available
        const photo = place.image
            ? `
                <img
                    src="../images/${place.image}"
                    alt="${place.name}"
                    class="location-photo"
                    onerror="this.style.display='none'"
                >
              `
            : "";

        // Popup content
        const popupContent = `
            <div class="location-popup">

                ${photo}

                <h3>${place.name}</h3>

                <p>${place.type}</p>

            </div>
        `;

        marker.bindPopup(popupContent);

    });

    // Add all markers to the map
    group.addTo(map);

    // Automatically adjust map to show every marker
    map.fitBounds(
    group.getBounds().pad(0.15),
    { maxZoom: 15 }
);

});
