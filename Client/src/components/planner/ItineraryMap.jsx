import L from 'leaflet';
import { MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../ui/StatusBadge';

function createNumberedMarkerIcon(order) {
  return L.divIcon({
    className: 'ceylon-itinerary-pin',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        border-radius: 9999px;
        background: #0b334c;
        color: #faf8f4;
        border: 3px solid #faf8f4;
        box-shadow: 0 6px 14px rgba(7, 33, 51, 0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        font-size: 12px;
        font-weight: 700;
      ">${order}</div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18],
  });
}

function FitBounds({ markers }) {
  const map = useMap();

  useEffect(() => {
    if (!markers || markers.length === 0) return;
    if (markers.length === 1) {
      map.setView([markers[0].coordinates.lat, markers[0].coordinates.lng], 12);
      return;
    }
    const bounds = L.latLngBounds(
      markers.map((m) => [m.coordinates.lat, m.coordinates.lng])
    );
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [map, markers]);

  return null;
}

export default function ItineraryMap({ markers = [] }) {
  const { t } = useLanguage();

  if (!markers.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-sand-200 bg-sand-50 px-6 py-10 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand-100 text-ocean-700">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-3 text-sm font-semibold text-ocean-950">
          {t('planner.result.noMapCoordsTitle')}
        </p>
        <p className="mt-1 max-w-md text-xs text-ocean-900/70 leading-relaxed">
          {t('planner.result.noMapCoordsDesc')}
        </p>
      </div>
    );
  }

  const positions = markers.map((m) => [m.coordinates.lat, m.coordinates.lng]);

  return (
    <div className="overflow-hidden rounded-2xl border border-sand-200 shadow-xs">
      <div className="h-80 w-full">
        <MapContainer
          center={positions[0]}
          zoom={8}
          scrollWheelZoom={false}
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitBounds markers={markers} />
          {positions.length > 1 && (
            <Polyline
              positions={positions}
              pathOptions={{
                color: '#187253',
                weight: 3,
                dashArray: '6 8',
                opacity: 0.85,
              }}
            />
          )}
          {markers.map((marker) => (
            <Marker
              key={`${marker.order}-${marker.name}`}
              position={[marker.coordinates.lat, marker.coordinates.lng]}
              icon={createNumberedMarkerIcon(marker.order)}
            >
              <Popup>
                <div className="space-y-1.5 font-sans min-w-[180px]">
                  {marker.dayNumber && (
                    <span className="inline-block rounded-full bg-ocean-50 px-2 py-0.5 text-[11px] font-semibold text-ocean-800">
                      {t('planner.result.dayPrefix')} {marker.dayNumber}
                    </span>
                  )}
                  <p className="font-semibold text-ocean-950 text-sm">{marker.name}</p>
                  {marker.description && (
                    <p className="text-xs text-ocean-900/75 line-clamp-2">
                      {marker.description}
                    </p>
                  )}
                  {marker.verificationStatus && (
                    <div className="pt-1">
                      <StatusBadge status={marker.verificationStatus} />
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
