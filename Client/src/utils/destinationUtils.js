import { normalizeVerificationStatus } from '../components/ui/StatusBadge';

/**
 * Strictly parses a boolean accessibility indicator without guessing.
 * Returns true, false, or null (unknown / not recorded).
 */
export function parseTriStateBoolean(value) {
  if (value === true || value === 1 || value === '1') return true;
  if (value === false || value === 0 || value === '0') return false;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (['true', 'yes', 'available', 'confirmed'].includes(normalized)) return true;
    if (['false', 'no', 'unavailable', 'none'].includes(normalized)) return false;
  }
  return null;
}

/**
 * Extracts normalized accessibility information from a destination record
 * and/or a dedicated `/destinations/:id/accessibility` response.
 * Never marks unknown fields as confirmed.
 */
export function extractAccessibilityInfo(destination = null, dedicatedAccessibility = null) {
  const embedded =
    destination?.accessibility && typeof destination.accessibility === 'object'
      ? destination.accessibility
      : {};
  const source = dedicatedAccessibility && typeof dedicatedAccessibility === 'object'
    ? { ...embedded, ...dedicatedAccessibility }
    : { ...embedded };

  const accessArray = Array.isArray(destination?.accessibility)
    ? destination.accessibility.map((item) => String(item).toLowerCase())
    : [];

  const wheelchairAccess =
    parseTriStateBoolean(
      source.wheelchair_access ??
        source.wheelchairAccess ??
        destination?.wheelchair_access ??
        destination?.wheelchairAccess
    ) ??
    (accessArray.includes('wheelchair-friendly') || accessArray.includes('wheelchair')
      ? true
      : null);

  const accessibleToilets = parseTriStateBoolean(
    source.accessible_toilets ??
      source.accessibleToilets ??
      source.accessible_restrooms ??
      destination?.accessible_toilets ??
      destination?.accessibleToilets
  );

  const ramps = parseTriStateBoolean(
    source.ramps ??
      source.has_ramps ??
      source.ramps_available ??
      destination?.ramps ??
      destination?.has_ramps
  );

  const elevators = parseTriStateBoolean(
    source.elevators ??
      source.has_elevators ??
      source.elevators_available ??
      destination?.elevators ??
      destination?.has_elevators
  );

  const rampsOrElevators =
    parseTriStateBoolean(
      source.ramps_or_elevators ??
        source.rampsOrElevators ??
        destination?.ramps_or_elevators
    ) ??
    (ramps === true || elevators === true
      ? true
      : ramps === false && elevators === false
        ? false
        : null);

  const accessibleParking = parseTriStateBoolean(
    source.accessible_parking ??
      source.accessibleParking ??
      source.parking_available ??
      source.parking ??
      destination?.accessible_parking ??
      destination?.accessibleParking
  );

  const rawStatus =
    source.verification_status ??
    source.verificationStatus ??
    source.status ??
    destination?.verification_status ??
    destination?.accessibility_status ??
    null;

  const verificationStatus = normalizeVerificationStatus(rawStatus);

  const verificationSource =
    source.verification_source ??
    source.verificationSource ??
    source.source ??
    destination?.verification_source ??
    destination?.source ??
    null;

  const verifiedAt =
    source.verified_at ??
    source.last_verified ??
    source.updated_at ??
    destination?.verified_at ??
    null;

  const notes =
    source.notes ??
    source.accessibility_notes ??
    source.description ??
    destination?.accessibility_notes ??
    null;

  const facilityDetails =
    destination?.facilities &&
    typeof destination.facilities === 'object' &&
    !Array.isArray(destination.facilities)
      ? destination.facilities
      : null;

  return {
    wheelchairAccess,
    accessibleToilets,
    ramps,
    elevators,
    rampsOrElevators,
    accessibleParking,
    verificationStatus,
    verificationSource,
    verifiedAt,
    notes,
    facilityDetails,
  };
}

export function extractCoordinates(entity) {
  if (!entity || typeof entity !== 'object') return null;
  const rawLat = entity.latitude ?? entity.lat ?? entity.coordinates?.lat;
  const rawLng = entity.longitude ?? entity.lng ?? entity.lon ?? entity.coordinates?.lng;
  const lat = Number(rawLat);
  const lng = Number(rawLng);
  if (Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0)) {
    return { lat, lng };
  }
  return null;
}

export function parseStringList(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') return item.trim();
        if (item && typeof item === 'object') {
          return (item.name || item.title || item.label || item.tip || '').trim();
        }
        return '';
      })
      .filter(Boolean);
  }
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parseStringList(parsed);
    } catch {
      // Fall back to newline/comma splitting
    }
    return value
      .split(/\r?\n|•|;/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Applies client-side refinement on already-fetched real API destinations
 * so filters remain accurate regardless of backend query param granularity.
 */
export function filterDestinationsList(destinations, filters) {
  const {
    q = '',
    district = '',
    category = '',
    budget = '',
    accessibility = {},
  } = filters;

  const normalizedQuery = q.trim().toLowerCase();
  const normalizedDistrict = district.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedBudget = budget.trim().toLowerCase();

  return destinations.filter((dest) => {
    if (normalizedQuery) {
      const haystack = [
        dest.name,
        dest.title,
        dest.district,
        dest.province,
        dest.location,
        dest.category,
        dest.short_description,
        dest.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    if (normalizedDistrict) {
      const destDistrict = (dest.district || dest.province || dest.location || '')
        .toString()
        .toLowerCase();
      if (!destDistrict.includes(normalizedDistrict)) return false;
    }

    if (normalizedCategory) {
      const destCategory = (dest.category || dest.type || '').toString().toLowerCase();
      if (!destCategory.includes(normalizedCategory)) return false;
    }

    if (normalizedBudget) {
      const destBudgetLevel = (dest.budget_level || dest.budget || '').toString().toLowerCase();
      const estimatedCost = Number(dest.estimated_cost ?? dest.entry_fee ?? dest.average_cost);

      if (destBudgetLevel) {
        if (!destBudgetLevel.includes(normalizedBudget)) {
          if (normalizedBudget === 'moderate' && !destBudgetLevel.includes('mid')) return false;
          if (normalizedBudget !== 'moderate') return false;
        }
      } else if (Number.isFinite(estimatedCost) && estimatedCost > 0) {
        if (normalizedBudget === 'budget' && estimatedCost > 15000) return false;
        if (
          normalizedBudget === 'moderate' &&
          (estimatedCost < 15000 || estimatedCost > 45000)
        ) {
          return false;
        }
        if (normalizedBudget === 'luxury' && estimatedCost < 45000) return false;
      }
    }

    const access = extractAccessibilityInfo(dest);
    if (accessibility.wheelchairAccess && access.wheelchairAccess !== true) return false;
    if (accessibility.accessibleToilets && access.accessibleToilets !== true) return false;
    if (accessibility.rampsOrElevators && access.rampsOrElevators !== true) return false;
    if (accessibility.accessibleParking && access.accessibleParking !== true) return false;
    if (accessibility.verifiedOnly && access.verificationStatus !== 'verified') return false;

    return true;
  });
}
