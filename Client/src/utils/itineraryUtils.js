import { normalizeVerificationStatus } from '../components/ui/StatusBadge';
import { extractCoordinates } from './destinationUtils';

export const STARTING_HUBS = [
  'Colombo',
  'Bandaranaike Intl Airport (CMB)',
  'Kandy',
  'Galle',
  'Negombo',
  'Ella',
  'Jaffna',
  'Ampara',
];

export const DESTINATION_REGIONS = [
  'Cultural Triangle',
  'Hill Country & Ella',
  'Southern Coast & Galle',
  'Kandy & Central Highlands',
  'East Coast & Trincomalee',
  'Wildlife & National Parks',
  'Ampara & Eastern Heritage',
];

export const INTEREST_OPTIONS = [
  { id: 'Heritage & Ancient Cities', labelKey: 'planner.interests.heritage' },
  { id: 'Hill Country & Tea', labelKey: 'planner.interests.hillCountry' },
  { id: 'Beaches & Coast', labelKey: 'planner.interests.beach' },
  { id: 'Wildlife & Safaris', labelKey: 'planner.interests.wildlife' },
  { id: 'Cultural & Temples', labelKey: 'planner.interests.cultural' },
  { id: 'Local Cuisine', labelKey: 'planner.interests.cuisine' },
  { id: 'Scenic Train Rides', labelKey: 'planner.interests.train' },
  { id: 'Wellness & Ayurveda', labelKey: 'planner.interests.wellness' },
];

export const TRANSPORT_OPTIONS = [
  { id: 'Private Car / Van', labelKey: 'planner.transport.privateCar' },
  { id: 'Accessible Van', labelKey: 'planner.transport.accessibleVan' },
  { id: 'Train + Local Transfer', labelKey: 'planner.transport.train' },
  { id: 'Tuk-Tuk & Local', labelKey: 'planner.transport.tuktuk' },
  { id: 'Public Bus', labelKey: 'planner.transport.bus' },
];

export const DURATION_PRESETS = [2, 3, 5, 7, 10];
export const BUDGET_PRESETS_LKR = [35000, 75000, 150000, 300000];

export function validateTripPlannerForm(values, t) {
  const errors = {};

  if (!values.startingLocation || !values.startingLocation.trim()) {
    errors.startingLocation = t('planner.validation.startingLocationRequired');
  }

  const days = Number(values.durationDays);
  if (!Number.isInteger(days) || days < 1 || days > 30) {
    errors.durationDays = t('planner.validation.durationRange');
  }

  const budget = Number(values.budgetLkr);
  if (!Number.isFinite(budget) || budget < 5000) {
    errors.budgetLkr = t('planner.validation.budgetMin');
  }

  const travellers = Number(values.travellers);
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > 20) {
    errors.travellers = t('planner.validation.travellersRange');
  }

  if (!Array.isArray(values.interests) || values.interests.length === 0) {
    errors.interests = t('planner.validation.interestsRequired');
  }

  return errors;
}

/**
 * Normalizes both canonical `/api/itineraries/generate` responses and
 * `/api/plan` responses into a unified display shape without inventing data.
 */
export function normalizeItineraryResponse(raw) {
  if (!raw) return null;

  // Resilient handling if raw is directly an array of days or stops
  if (Array.isArray(raw)) {
    raw = {
      id: `itin-${Date.now()}`,
      title: 'Sri Lanka Travel Plan',
      days: raw,
      itinerary: raw,
    };
  } else if (typeof raw !== 'object') {
    return null;
  }

  const id = raw.id ?? raw.itinerary_id ?? `itin-${Date.now()}`;
  const title = raw.title || raw.name || 'Sri Lanka Tour Plan';
  const summary = raw.summary || raw.overview || null;
  const aiExplanation =
    raw.ai_explanation ||
    raw.aiExplanation ||
    raw.recommendation_explanation ||
    raw.rationale ||
    raw.reasoning ||
    null;

  const estimatedTotalLkr =
    raw.estimatedTotalLKR ??
    raw.total_estimated_cost ??
    raw.totalEstimatedCost ??
    raw.estimated_cost ??
    null;

  const withinBudget =
    typeof raw.withinBudget === 'boolean'
      ? raw.withinBudget
      : typeof raw.within_budget === 'boolean'
        ? raw.within_budget
        : null;

  const costBreakdown = raw.fareBreakdown || raw.cost_breakdown || raw.costBreakdown || null;
  const emergencyInfo = raw.emergencyInfo || raw.emergency_info || null;

  const rawDays = Array.isArray(raw.days)
    ? raw.days
    : Array.isArray(raw.schedule)
      ? raw.schedule
      : Array.isArray(raw.itinerary)
        ? raw.itinerary
        : [];

  const days = rawDays.map((entry, idx) => {
    const dayNumber = entry.day ?? entry.day_number ?? entry.dayNumber ?? idx + 1;
    const rawStops = Array.isArray(entry.activities)
      ? entry.activities
      : Array.isArray(entry.stops)
        ? entry.stops
        : Array.isArray(entry.destinations)
          ? entry.destinations
          : null;

    if (rawStops) {
      const stops = rawStops.map((stop, stopIdx) => {
        const coords = extractCoordinates(stop);
        const rawVerification =
          stop.verification_status ??
          stop.accessibility_status ??
          stop.accessibility?.verification_status ??
          null;

        return {
          key: `${dayNumber}-${stopIdx}`,
          destinationId: stop.destination_id ?? stop.destinationId ?? null,
          name: stop.name || stop.destination || stop.destinationName || stop.title || `Stop ${stopIdx + 1}`,
          time: stop.time || stop.time_of_day || stop.slot || null,
          description: stop.description || stop.activity || stop.details || '',
          estimatedCostLkr: stop.estimated_cost ?? stop.estimatedCostLKR ?? stop.cost ?? null,
          accessibilityText:
            typeof stop.accessibility === 'string'
              ? stop.accessibility
              : stop.accessibility_notes || stop.accessibilityMatch || stop.accessibility?.notes || null,
          verificationStatus: rawVerification
            ? normalizeVerificationStatus(rawVerification)
            : null,
          explanation: stop.explanation || stop.ai_explanation || stop.reason || null,
          coordinates: coords,
          verifiedServices: Array.isArray(stop.verifiedServices) ? stop.verifiedServices : [],
          driverPhrase: stop.driverSinhalaPhrase || stop.local_phrase || null,
        };
      });

      return {
        dayNumber,
        title: entry.title || entry.theme || entry.region || null,
        estimatedCostLkr: entry.estimated_cost ?? entry.estimatedCostLKR ?? null,
        explanation: entry.explanation || entry.ai_explanation || null,
        stops,
      };
    }

    // Flat day object format (e.g. from Express POST /api/plan)
    const coords = extractCoordinates(entry);
    const rawVerification =
      entry.verification_status ?? entry.accessibility_status ?? null;

    return {
      dayNumber,
      title: entry.destinationName || entry.destination || entry.title || null,
      estimatedCostLkr: entry.estimated_cost ?? entry.estimatedCostLKR ?? null,
      explanation: entry.explanation || entry.ai_explanation || null,
      stops: [
        {
          key: `${dayNumber}-0`,
          destinationId: entry.destination_id ?? entry.destinationId ?? null,
          name: entry.destinationName || entry.destination || entry.title || `Day ${dayNumber}`,
          time: entry.time || null,
          description: entry.travelSteps || entry.description || entry.activity || '',
          estimatedCostLkr: entry.estimated_cost ?? entry.estimatedCostLKR ?? null,
          accessibilityText: entry.accessibilityMatch || entry.accessibility_notes || null,
          verificationStatus: rawVerification
            ? normalizeVerificationStatus(rawVerification)
            : null,
          explanation: entry.reason || entry.ai_reason || null,
          coordinates: coords,
          verifiedServices: Array.isArray(entry.verifiedServices) ? entry.verifiedServices : [],
          driverPhrase: entry.driverSinhalaPhrase || null,
        },
      ],
    };
  });

  // Collect all stops with valid coordinates for Leaflet markers
  const mapMarkers = [];
  days.forEach((day) => {
    day.stops.forEach((stop) => {
      if (stop.coordinates) {
        mapMarkers.push({
          order: mapMarkers.length + 1,
          dayNumber: day.dayNumber,
          name: stop.name,
          description: stop.description,
          coordinates: stop.coordinates,
          verificationStatus: stop.verificationStatus,
          estimatedCostLkr: stop.estimatedCostLkr,
        });
      }
    });
  });

  // Also include top-level map_markers / markers if backend provides them separately
  const topMarkers = Array.isArray(raw.map_markers)
    ? raw.map_markers
    : Array.isArray(raw.markers)
      ? raw.markers
      : [];

  if (mapMarkers.length === 0 && topMarkers.length > 0) {
    topMarkers.forEach((marker, idx) => {
      const coords = extractCoordinates(marker);
      if (coords) {
        mapMarkers.push({
          order: idx + 1,
          dayNumber: marker.day ?? marker.day_number ?? null,
          name: marker.name || marker.title || `Stop ${idx + 1}`,
          description: marker.description || '',
          coordinates: coords,
          verificationStatus: marker.verification_status
            ? normalizeVerificationStatus(marker.verification_status)
            : null,
          estimatedCostLkr: marker.estimated_cost ?? null,
        });
      }
    });
  }

  return {
    id,
    title,
    summary,
    aiExplanation,
    estimatedTotalLkr:
      estimatedTotalLkr !== null && Number.isFinite(Number(estimatedTotalLkr))
        ? Number(estimatedTotalLkr)
        : null,
    withinBudget,
    costBreakdown,
    emergencyInfo,
    days,
    mapMarkers,
    language: raw.language || raw.preferred_language || null,
  };
}
