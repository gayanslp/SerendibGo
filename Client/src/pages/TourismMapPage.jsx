import L from 'leaflet';
import {
  Accessibility,
  ArrowRight,
  Compass,
  Filter,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import Button from '../components/ui/Button';
import { DestinationCardSkeleton, ErrorState } from '../components/ui/FeedbackStates';
import StatusBadge from '../components/ui/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { useDestinations } from '../hooks/useDestinations';
import { SRI_LANKA_DISTRICTS } from '../utils/tourismConstants';

// Custom Pin Icons
function createCustomPin(isAccessible) {
  const bg = isAccessible ? '#2a8b64' : '#0b334c';
  return L.divIcon({
    className: 'ceylon-island-pin',
    html: `
      <div style="
        width: 36px;
        height: 36px;
        border-radius: 9999px;
        background: ${bg};
        border: 3px solid #ffffff;
        box-shadow: 0 4px 14px rgba(7, 33, 51, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.2s ease;
      ">
        <div style="width: 10px; height: 10px; border-radius: 9999px; background: #ffffff;"></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
}

const accessiblePinIcon = createCustomPin(true);
const standardPinIcon = createCustomPin(false);

function MapCenterController({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function TourismMapPage() {
  const { t } = useLanguage();
  const { destinations, loading, error, refetch } = useDestinations();

  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [wheelchairOnly, setWheelchairOnly] = useState(false);
  const [activeCenter, setActiveCenter] = useState([7.8731, 80.7718]);
  const [activeZoom, setActiveZoom] = useState(8);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      if (selectedDistrict !== 'all' && d.district !== selectedDistrict && d.region !== selectedDistrict) {
        return false;
      }
      if (wheelchairOnly) {
        const isAccess = d.wheelchair_access === true || (Array.isArray(d.accessibility) && d.accessibility.includes('wheelchair-friendly'));
        if (!isAccess) return false;
      }
      return d.latitude && d.longitude;
    });
  }, [destinations, selectedDistrict, wheelchairOnly]);

  const handleFocusDestination = (dest) => {
    if (dest.latitude && dest.longitude) {
      setActiveCenter([dest.latitude, dest.longitude]);
      setActiveZoom(13);
    }
  };

  return (
    <div className="bg-sand-50 min-h-[85vh] pb-16">
      {/* Header Band */}
      <section className="border-b border-sand-200/80 bg-sand-100/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
                Interactive Island Explorer
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-ocean-950 sm:text-3xl">
                Sri Lanka Tourism & Accessibility Map
              </h1>
            </div>

            {/* Filter controls in header */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="rounded-xl border border-sand-200 bg-white px-3 py-2 text-xs font-medium text-ocean-950 focus:outline-none"
              >
                <option value="all">All Districts ({destinations.length})</option>
                {SRI_LANKA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>{dist}</option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setWheelchairOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  wheelchairOnly
                    ? 'border-tropical-600 bg-tropical-600 text-white'
                    : 'border-sand-200 bg-white text-ocean-900 hover:bg-sand-100'
                }`}
              >
                <Accessibility className="h-4 w-4" />
                <span>Wheelchair Verified Only</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Map + Sidebar Content */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        {error ? (
          <ErrorState
            title="Failed to Load Map Destinations"
            description="Could not connect to the destinations directory."
            errorDetail={error.message}
            onRetry={refetch}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Interactive Leaflet Map Container */}
            <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-[var(--shadow-card)] lg:col-span-8">
              <div className="h-[550px] w-full sm:h-[650px] relative">
                <MapContainer
                  center={activeCenter}
                  zoom={activeZoom}
                  scrollWheelZoom={true}
                  className="h-full w-full z-0"
                >
                  <MapCenterController center={activeCenter} zoom={activeZoom} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {filtered.map((dest) => {
                    const isWheelchair = dest.wheelchair_access === true ||
                      (Array.isArray(dest.accessibility) && dest.accessibility.includes('wheelchair-friendly'));

                    return (
                      <Marker
                        key={dest.id}
                        position={[dest.latitude, dest.longitude]}
                        icon={isWheelchair ? accessiblePinIcon : standardPinIcon}
                      >
                        <Popup className="ceylon-custom-popup">
                          <div className="p-1 max-w-[240px]">
                            {dest.image_url && (
                              <img
                                src={dest.image_url}
                                alt={dest.name}
                                className="h-28 w-full rounded-lg object-cover mb-2"
                              />
                            )}
                            <h4 className="font-bold text-sm text-ocean-950 font-display">
                              {dest.name}
                            </h4>
                            <p className="text-xs text-ocean-700 mt-0.5">
                              {dest.district || dest.region} • {dest.category || 'Attraction'}
                            </p>
                            <p className="text-xs text-ocean-900/80 mt-1.5 line-clamp-2">
                              {dest.short_description || dest.description}
                            </p>
                            <div className="mt-2.5 pt-2 border-t border-sand-200 flex justify-between items-center">
                              <span className="text-[11px] font-semibold text-tropical-700">
                                {dest.entryFeeLKR > 0 ? `LKR ${dest.entryFeeLKR}` : 'Free Entry'}
                              </span>
                              <Link
                                to={`/destinations/${dest.id}`}
                                className="text-xs font-bold text-ocean-900 hover:text-tropical-600 underline"
                              >
                                View Details &rarr;
                              </Link>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    );
                  })}
                </MapContainer>

                {/* Map Legend Floating Tag */}
                <div className="absolute bottom-4 left-4 z-10 rounded-2xl bg-white/95 backdrop-blur-sm p-3 shadow-md border border-sand-200 text-xs text-ocean-900 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-tropical-600" />
                    <span>Wheelchair Accessible Destination</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-ocean-900" />
                    <span>Standard Scenic / Cultural Site</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Listing */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-2xl border border-sand-200 bg-sand-100/60 p-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-ocean-950 uppercase tracking-wider">
                  Showing {filtered.length} Locations
                </span>
                <span className="text-xs text-ocean-900/60">
                  Click to center map
                </span>
              </div>

              <div className="max-h-[580px] overflow-y-auto space-y-3 pr-1">
                {filtered.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => handleFocusDestination(dest)}
                    className="cursor-pointer rounded-2xl border border-sand-200 bg-white p-4 shadow-xs transition-all hover:border-tropical-300 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm text-ocean-950 font-display">
                        {dest.name}
                      </h4>
                      <StatusBadge status={dest.verification_status || 'verified'} size="sm" />
                    </div>
                    <p className="mt-1 text-xs text-ocean-700">
                      {dest.district || dest.region} • {dest.category}
                    </p>
                    <p className="mt-1 text-xs text-ocean-900/70 line-clamp-2">
                      {dest.short_description || dest.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-sand-100 text-xs">
                      <span className="font-semibold text-tropical-700">
                        {dest.entryFeeLKR > 0 ? `LKR ${dest.entryFeeLKR.toLocaleString()}` : 'Free Entry'}
                      </span>
                      <Link
                        to={`/destinations/${dest.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-ocean-900 hover:text-tropical-600"
                      >
                        Details &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
