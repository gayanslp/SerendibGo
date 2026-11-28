import L from 'leaflet';
import { MapPin } from 'lucide-react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { useLanguage } from '../../context/LanguageContext';

const destinationPinIcon = L.divIcon({
  className: 'ceylon-map-pin',
  html: `
    <div style="
      width: 34px;
      height: 34px;
      border-radius: 9999px;
      background: #0b334c;
      border: 3px solid #faf8f4;
      box-shadow: 0 6px 16px rgba(7, 33, 51, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="width: 10px; height: 10px; border-radius: 9999px; background: #47aa82;"></div>
    </div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -18],
});

export default function DestinationMiniMap({ name, district, coordinates }) {
  const { t } = useLanguage();

  if (!coordinates) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-sand-200 bg-sand-50 px-6 py-10 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand-100 text-ocean-700">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-3 text-sm font-semibold text-ocean-950">
          {t('details.noCoordinatesTitle')}
        </p>
        <p className="mt-1 max-w-sm text-xs text-ocean-900/70">
          {t('details.noCoordinatesDesc')}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-sand-200 shadow-xs">
      <div className="h-72 w-full sm:h-80">
        <MapContainer
          center={[coordinates.lat, coordinates.lng]}
          zoom={13}
          scrollWheelZoom={false}
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker
            position={[coordinates.lat, coordinates.lng]}
            icon={destinationPinIcon}
          >
            <Popup>
              <div className="font-sans">
                <p className="font-semibold text-ocean-950">{name}</p>
                {district && <p className="text-xs text-ocean-700">{district}</p>}
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
