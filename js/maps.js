// Google Maps Integration

// Custom Map Styles (from technical_specs.md)
const cafeMapStyles = [
    {
        featureType: "all",
        elementType: "geometry",
        stylers: [{ color: "#F9F6F0" }] // Cream background
    },
    {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#B8D4E8" }]
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#FFFFFF" }]
    },
    {
        featureType: "road",
        elementType: "geometry.stroke",
        stylers: [{ color: "#E8DCC4" }]
    },
    {
        featureType: "landscape.natural",
        elementType: "geometry",
        stylers: [{ color: "#E8F5E8" }]
    },
    {
        featureType: "poi",
        elementType: "geometry",
        stylers: [{ color: "#F0EDE5" }]
    },
    {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6B4423" }]
    },
    {
        featureType: "poi.business",
        stylers: [{ visibility: "off" }] // Hide other businesses
    },
    {
        featureType: "all",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6B4423" }]
    },
    {
        featureType: "all",
        elementType: "labels.text.stroke",
        stylers: [{ color: "#FFFFFF" }, { weight: 3 }]
    }
];

function initMap() {
    const cafeLocation = {
        lat: 40.6925, // Borough Hall area in Brooklyn (Placeholder)
        lng: -73.9904
    };

    // Check if Google Maps API is loaded
    if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
        console.error("Google Maps API not loaded. Check your API key.");
        const mapElement = document.getElementById("map");
        if (mapElement) {
            mapElement.innerHTML = '<div style="height:100%; display:flex; align-items:center; justify-content:center; background:#E8DCC4; color:#6B4423; padding:1rem; text-align:center;">Map Preview (API Key Required)<br>123 Coffee Street, Brooklyn, NY</div>';
        }
        return;
    }

    const mapOptions = {
        zoom: 15,
        center: cafeLocation,
        styles: cafeMapStyles,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: false,
        streetViewControl: true,
        rotateControl: false,
        fullscreenControl: true,
        gestureHandling: 'cooperative',
    };

    const map = new google.maps.Map(
        document.getElementById("map"),
        mapOptions
    );

    // Custom marker
    // Note: Standard marker for now as we don't have a custom SVG uploaded yet
    const marker = new google.maps.Marker({
        position: cafeLocation,
        map: map,
        title: "Cozy Cup Cafe",
        animation: google.maps.Animation.DROP,
    });

    const infoWindowContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 10px; max-width: 250px;">
        <h3 style="margin: 0 0 8px 0; color: #6B4423; font-size: 18px;">Cozy Cup Cafe</h3>
        <p style="margin: 0 0 8px 0; color: #3A3A3A; font-size: 14px;">
          Artisan coffee & fresh pastries
        </p>
        <p style="margin: 0; font-size: 13px; color: #666;">
          Open: Mon-Fri 7am-7pm<br>
          Sat-Sun 8am-8pm
        </p>
      </div>
  `;

    const infoWindow = new google.maps.InfoWindow({
        content: infoWindowContent
    });

    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });
}

// Function to handle "Get Directions" button
function openDirections() {
    const destination = "123 Coffee Street, Brooklyn, NY 11201";
    const encodedDestination = encodeURIComponent(destination);

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
        window.open(`https://maps.google.com/maps?daddr=${encodedDestination}`, '_blank');
    } else {
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedDestination}`, '_blank');
    }
}

// Global expose for callback
window.initMap = initMap;
window.openDirections = openDirections;

// Auto-check for API on load (for development/fallback)
document.addEventListener('DOMContentLoaded', () => {
    // If initMap hasn't been called by the API script (because it's missing or commented out)
    // we manually check and show the fallback.
    setTimeout(() => {
        if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
            initMap(); // This will trigger the error check inside initMap
        }
    }, 1000); // Wait a bit for async script to potentially load
});
