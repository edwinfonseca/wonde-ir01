
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Business } from '../data/businesses';

interface BusinessMapProps {
  businesses: Business[];
  onBusinessPress?: (business: Business) => void;
}

export default function BusinessMap({
  businesses,
  onBusinessPress,
}: BusinessMapProps) {
  const markers = JSON.stringify(
    businesses.map((business) => ({
      id: business.id,
      name: business.name,
      category: business.category,
      emoji: business.emoji,
      latitude: business.latitude,
      longitude: business.longitude,
    }))
  );

  const mapHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        html, body, #map {
          height: 100%;
          width: 100%;
          margin: 0;
          padding: 0;
        }
          .business-marker {
          background: transparent;
          border: none;
        }

        .marker-emoji {
          width: 42px;
          height: 42px;
          background: white;
          border: 2px solid #159B8E;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
        }
      </style>
    </head>
    <body>
      <div id="map"></div>

      <script>
        const businesses = ${markers};

        const map = L.map('map');

        L.tileLayer(
          'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
          }
        ).addTo(map);

        const markerPoints = [];

        businesses.forEach((business) => {
          const position = [
            business.latitude,
            business.longitude
          ];

          markerPoints.push(position);

          const customIcon = L.divIcon({
            className: 'business-marker',
            html: '<div class="marker-emoji">' + business.emoji + '</div>',
            iconSize: [44, 44],
            iconAnchor: [22, 22],
            popupAnchor: [0, -22],
          });

          const marker = L.marker(position, {
            icon: customIcon,
          }).addTo(map);

          marker.bindPopup(
            '<strong>' + business.name + '</strong><br>' +
            business.category
          );

          marker.on('click', function () {
            window.ReactNativeWebView.postMessage(business.id);
          });
        });

        if (markerPoints.length > 0) {
          map.fitBounds(markerPoints, {
            padding: [30, 30],
            maxZoom: 16
          });
        } else {
          map.setView([5.778, -73.117], 14);
        }
      </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: mapHTML }}
        style={styles.map}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        userAgent="LaCuadra/1.0 (aplicacion de directorio comunitario)"
        onMessage={(event) => {
          const businessId = event.nativeEvent.data;

          const selectedBusiness = businesses.find(
            (business) => business.id === businessId
          );

          if (selectedBusiness && onBusinessPress) {
            onBusinessPress(selectedBusiness);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 280,
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
});
