# Technical Specifications Document

## Google Maps API Setup Guide

### Step 1: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable these APIs:
   - Maps JavaScript API
   - Places API (optional, for reviews/ratings)
   - Geocoding API (optional, for address lookup)
4. Create credentials → API Key
5. Restrict your API key:
   - HTTP referrers: Add your domain
   - API restrictions: Select only needed APIs

### Step 2: Map Styling Configuration

```javascript
// maps.js - Custom Cafe-themed Map Styles

const cafeMapStyles = [
  // Background color
  {
    featureType: "all",
    elementType: "geometry",
    stylers: [{ color: "#F9F6F0" }]
  },
  // Water
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#B8D4E8" }]
  },
  // Roads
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
  // Parks and green spaces
  {
    featureType: "landscape.natural",
    elementType: "geometry",
    stylers: [{ color: "#E8F5E8" }]
  },
  // POI (Points of Interest)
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
  // Hide unnecessary POIs
  {
    featureType: "poi.business",
    stylers: [{ visibility: "off" }]
  },
  // Transit
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#E8DCC4" }]
  },
  // Labels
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

// Initialize map with custom styling
function initMap() {
  const cafeLocation = { 
    lat: 40.7589, // Replace with your cafe's latitude
    lng: -73.9851  // Replace with your cafe's longitude
  };

  const mapOptions = {
    zoom: 16,
    center: cafeLocation,
    styles: cafeMapStyles,
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    scaleControl: false,
    streetViewControl: true,
    rotateControl: false,
    fullscreenControl: true,
    gestureHandling: 'cooperative', // Prevents accidental scrolling
  };

  const map = new google.maps.Map(
    document.getElementById("map"), 
    mapOptions
  );

  // Custom marker with cafe logo
  const marker = new google.maps.Marker({
    position: cafeLocation,
    map: map,
    title: "Your Cafe Name",
    animation: google.maps.Animation.DROP,
    icon: {
      url: 'images/icons/cafe-marker.svg', // Your custom marker
      scaledSize: new google.maps.Size(50, 50),
      origin: new google.maps.Point(0, 0),
      anchor: new google.maps.Point(25, 50)
    }
  });

  // Info window with cafe details
  const infoWindow = new google.maps.InfoWindow({
    content: `
      <div style="font-family: 'Inter', sans-serif; padding: 10px; max-width: 250px;">
        <h3 style="margin: 0 0 8px 0; color: #6B4423; font-size: 18px;">Your Cafe Name</h3>
        <p style="margin: 0 0 8px 0; color: #3A3A3A; font-size: 14px;">
          Artisan coffee & fresh pastries
        </p>
        <p style="margin: 0 0 8px 0; color: #3A3A3A; font-size: 14px;">
          ⭐ 4.8 (250 reviews)
        </p>
        <p style="margin: 0; font-size: 13px; color: #666;">
          Open: Mon-Fri 7am-7pm<br>
          Sat-Sun 8am-8pm
        </p>
      </div>
    `
  });

  // Show info window on marker click
  marker.addListener('click', () => {
    infoWindow.open(map, marker);
  });

  // Optional: Auto-open info window
  setTimeout(() => {
    infoWindow.open(map, marker);
  }, 500);
}

// Load map when page is ready
window.addEventListener('load', initMap);
```

### Step 3: HTML Implementation

```html
<!-- Location Section -->
<section id="location" class="location-section">
  <div class="container">
    <div class="section-header">
      <h2>Visit Us</h2>
      <p>Find your way to great coffee</p>
    </div>
    
    <div class="location-wrapper">
      <!-- Map Container -->
      <div class="map-container">
        <div id="map"></div>
      </div>
      
      <!-- Location Info Sidebar -->
      <div class="location-info">
        <div class="info-card">
          <div class="icon-wrapper">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <div class="info-content">
            <h4>Address</h4>
            <p>123 Coffee Street<br>Brooklyn, NY 11201</p>
          </div>
        </div>

        <div class="info-card">
          <div class="icon-wrapper">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div class="info-content">
            <h4>Hours</h4>
            <table class="hours-table">
              <tr>
                <td>Monday - Friday</td>
                <td>7:00 AM - 7:00 PM</td>
              </tr>
              <tr>
                <td>Saturday - Sunday</td>
                <td>8:00 AM - 8:00 PM</td>
              </tr>
            </table>
          </div>
        </div>

        <div class="info-card">
          <div class="icon-wrapper">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
          <div class="info-content">
            <h4>Contact</h4>
            <p><a href="tel:+15551234567">(555) 123-4567</a></p>
            <p><a href="mailto:hello@yourcafe.com">hello@yourcafe.com</a></p>
          </div>
        </div>

        <button class="btn-directions" onclick="openDirections()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
          </svg>
          Get Directions
        </button>
      </div>
    </div>
  </div>
</section>

<!-- Load Google Maps API -->
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer></script>
```

### Step 4: CSS Styling

```css
/* Location Section Styles */
.location-section {
  padding: 120px 0;
  background: #F9F6F0;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-family: 'Playfair Display', serif;
  font-size: 48px;
  color: #6B4423;
  margin-bottom: 12px;
}

.section-header p {
  font-size: 18px;
  color: #666;
}

.location-wrapper {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

/* Map Container */
.map-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(107, 68, 35, 0.1);
  height: 500px;
}

#map {
  width: 100%;
  height: 100%;
}

/* Location Info Sidebar */
.location-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  gap: 16px;
}

.icon-wrapper {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background: #E8DCC4;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon {
  width: 24px;
  height: 24px;
  color: #6B4423;
  stroke-width: 2;
}

.info-content h4 {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  color: #6B4423;
  margin-bottom: 8px;
}

.info-content p {
  color: #3A3A3A;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

.info-content a {
  color: #6B4423;
  text-decoration: none;
  transition: color 0.3s;
}

.info-content a:hover {
  color: #C87D5C;
}

/* Hours Table */
.hours-table {
  width: 100%;
  font-size: 14px;
}

.hours-table td {
  padding: 4px 0;
  color: #3A3A3A;
}

.hours-table td:first-child {
  font-weight: 500;
  padding-right: 16px;
}

/* Directions Button */
.btn-directions {
  background: #6B4423;
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 8px;
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
}

.btn-directions:hover {
  background: #C87D5C;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(107, 68, 35, 0.2);
}

.btn-directions svg {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}

/* Responsive Design */
@media (max-width: 768px) {
  .location-wrapper {
    grid-template-columns: 1fr;
  }
  
  .map-container {
    height: 400px;
  }
}
```

### Step 5: JavaScript Functions

```javascript
// Directions function
function openDirections() {
  const destination = "123 Coffee Street, Brooklyn, NY 11201"; // Your cafe address
  const encodedDestination = encodeURIComponent(destination);
  
  // Detect if mobile to open native maps app
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  
  if (isMobile) {
    // Open native maps app
    window.open(`https://maps.google.com/maps?daddr=${encodedDestination}`, '_blank');
  } else {
    // Open Google Maps in browser
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedDestination}`, '_blank');
  }
}

// Optional: Calculate distance from user location
function calculateDistance() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const userLat = position.coords.latitude;
      const userLng = position.coords.longitude;
      const cafeLat = 40.7589; // Your cafe's latitude
      const cafeLng = -73.9851; // Your cafe's longitude
      
      const distance = getDistanceFromLatLonInKm(userLat, userLng, cafeLat, cafeLng);
      
      console.log(`You are ${distance.toFixed(1)} km away from the cafe`);
      // Display this to user
    });
  }
}

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
```

---

## Performance Optimization

### Image Optimization
```html
<!-- Use WebP with fallback -->
<picture>
  <source srcset="images/hero.webp" type="image/webp">
  <img src="images/hero.jpg" alt="Cafe interior" loading="lazy">
</picture>
```

### Lazy Loading
```javascript
// Intersection Observer for lazy loading
const images = document.querySelectorAll('img[loading="lazy"]');

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}
```

### CSS Critical Path
```html
<!-- Inline critical CSS in head -->
<style>
  /* Critical above-fold styles */
  body { margin: 0; font-family: 'Inter', sans-serif; }
  .hero { min-height: 100vh; background: #F9F6F0; }
</style>

<!-- Load full CSS asynchronously -->
<link rel="preload" href="css/main.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
```

---

## Security Best Practices

1. **API Key Restrictions**
   - Restrict to specific domains
   - Limit to necessary APIs only
   - Monitor usage regularly

2. **HTTPS**
   - Always use HTTPS for production
   - Get free SSL from Let's Encrypt

3. **Content Security Policy**
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://maps.googleapis.com; 
               img-src 'self' data: https://maps.gstatic.com https://maps.googleapis.com;
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;">
```

---

## Testing Checklist

### Functionality
- [ ] Map loads correctly
- [ ] Custom marker displays
- [ ] Info window appears on click
- [ ] Zoom controls work
- [ ] Street view functions
- [ ] Directions button opens maps
- [ ] Mobile maps app opens on mobile

### Performance
- [ ] Page load < 2 seconds
- [ ] Map loads < 1 second
- [ ] No layout shift (CLS < 0.1)
- [ ] Lighthouse score > 90

### Responsive
- [ ] Works on iPhone (Safari)
- [ ] Works on Android (Chrome)
- [ ] Works on tablet
- [ ] Works on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Touch gestures work

### Accessibility
- [ ] Keyboard navigation
- [ ] Screen reader compatible
- [ ] Focus indicators visible
- [ ] Alt text present

