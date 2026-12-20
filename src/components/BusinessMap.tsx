
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Business } from '../data/businesses';

interface Location {
  latitude: number;
  longitude: number;
}

interface BusinessMapProps {
  businesses: Business[];
  onBusinessPress?: (business: Business) => void;

  // Propiedades para seleccionar una ubicación
  selectable?: boolean;
  selectedLocation?: Location | null;
  onLocationSelect?: (location: Location) => void;
}

export default function BusinessMap({
  businesses,
  onBusinessPress,
  selectable = false,
  selectedLocation = null,
  onLocationSelect,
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

  const initialLocation = JSON.stringify(selectedLocation);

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

        .location-marker {
          background: transparent;
          border: none;
          font-size: 36px;
          text-align: center;
        }
      </style>
    </head>

    <body>
      <div id="map"></div>

      <script>
        const businesses = ${markers};
        const selectable = ${selectable};
        const initialLocation = ${initialLocation};

        const map = L.map('map');

        L.tileLayer(
          'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
          }
        ).addTo(map);

        const markerPoints = [];

        // Marcadores de negocios existentes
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
            window.ReactNativeWebView.postMessage(
              JSON.stringify({
                type: 'business',
                id: business.id
              })
            );
          });
        });

        // Marcador de ubicación seleccionada
        let locationMarker = null;

        const locationIcon = L.divIcon({
          className: 'location-marker',
          html: '📍',
          iconSize: [40, 40],
          iconAnchor: [20, 36],
        });

        function updateLocation(latitude, longitude) {
          const position = [latitude, longitude];

          if (locationMarker) {
            locationMarker.setLatLng(position);
          } else {
            locationMarker = L.marker(position, {
              icon: locationIcon,
              draggable: true,
            }).addTo(map);

            locationMarker.on('dragend', function () {
              const position = locationMarker.getLatLng();

              sendLocation(position.lat, position.lng);
            });
          }

          sendLocation(latitude, longitude);
        }

        function sendLocation(latitude, longitude) {
          window.ReactNativeWebView.postMessage(
            JSON.stringify({
              type: 'location',
              latitude: latitude,
              longitude: longitude
            })
          );
        }

        // Si ya existe una ubicación seleccionada,
        // mostrarla al abrir el mapa
        if (selectable) {
          if (initialLocation) {
            map.setView(
              [initialLocation.latitude, initialLocation.longitude],
              16
            );

            updateLocation(
              initialLocation.latitude,
              initialLocation.longitude
            );
          } else {
            map.setView([5.778, -73.117], 14);
          }

          // Seleccionar ubicación tocando el mapa
          map.on('click', function (event) {
            updateLocation(
              event.latlng.lat,
              event.latlng.lng
            );
          });

        } else {
          if (markerPoints.length > 0) {
            map.fitBounds(markerPoints, {
              padding: [30, 30],
              maxZoom: 16
            });
          } else {
            map.setView([5.778, -73.117], 14);
          }
        }
      </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: mapHTML, baseUrl: 'https://tu-dominio.com' }}
        nestedScrollEnabled
        style={styles.map}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        userAgent="LaCuadra/1.0 (aplicacion de directorio comunitario)"

        onMessage={(event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);

            if (data.type === 'business') {
              const selectedBusiness = businesses.find(
                (business) => business.id === data.id
              );

              if (selectedBusiness && onBusinessPress) {
                onBusinessPress(selectedBusiness);
              }
            }

            if (data.type === 'location' && onLocationSelect) {
              onLocationSelect({
                latitude: data.latitude,
                longitude: data.longitude,
              });
            }
          } catch (error) {
            console.log('Error al recibir datos del mapa:', error);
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
