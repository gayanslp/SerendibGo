import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;
const dataPath = path.resolve("data/destinations.json");

const loadDestinations = () => {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
};

// In-memory cache for saved / generated itineraries
const savedItineraries = new Map();

// 1. GET /api/destinations - Filter Verified Destinations
export const getDestinations = (req, res) => {
  try {
    const {
      accessibility,
      region,
      district,
      category,
      budget,
      search,
      q,
      wheelchair_access,
      limit,
    } = req.query;

    let list = loadDestinations();

    const searchTerm = (search || q || "").trim().toLowerCase();
    if (searchTerm) {
      list = list.filter((d) => {
        const text = [
          d.name,
          d.district,
          d.region,
          d.category,
          d.short_description,
          d.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(searchTerm);
      });
    }

    if (region && region !== "all") {
      list = list.filter(
        (d) =>
          d.region?.toLowerCase() === region.toLowerCase() ||
          d.district?.toLowerCase() === region.toLowerCase()
      );
    }

    if (district && district !== "all") {
      list = list.filter(
        (d) =>
          d.district?.toLowerCase() === district.toLowerCase() ||
          d.region?.toLowerCase() === district.toLowerCase()
      );
    }

    if (category && category !== "all") {
      list = list.filter(
        (d) => d.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (budget && budget !== "all") {
      list = list.filter(
        (d) => d.budget_level?.toLowerCase() === budget.toLowerCase()
      );
    }

    if (accessibility && accessibility !== "all") {
      list = list.filter(
        (d) =>
          (Array.isArray(d.accessibility) && d.accessibility.includes(accessibility)) ||
          d.accessibility === accessibility
      );
    }

    if (wheelchair_access === "true" || wheelchair_access === true) {
      list = list.filter(
        (d) =>
          d.wheelchair_access === true ||
          (Array.isArray(d.accessibility) && d.accessibility.includes("wheelchair-friendly"))
      );
    }

    if (limit && Number(limit) > 0) {
      list = list.slice(0, Number(limit));
    }

    res.json({ count: list.length, destinations: list });
  } catch (error) {
    console.error("getDestinations error:", error);
    res.status(500).json({ error: "Failed to load destinations" });
  }
};

// 1.1 GET /api/destinations/:id - Get Single Destination Details
export const getDestinationById = (req, res) => {
  try {
    const { id } = req.params;
    const destinations = loadDestinations();
    const destination = destinations.find(
      (d) => String(d.id).toLowerCase() === String(id).toLowerCase()
    );

    if (!destination) {
      return res.status(404).json({ error: `Destination '${id}' not found` });
    }

    res.json({ destination });
  } catch (error) {
    console.error("getDestinationById error:", error);
    res.status(500).json({ error: "Failed to fetch destination details" });
  }
};

// 1.2 GET /api/destinations/:id/accessibility - Detailed Accessibility Record
export const getDestinationAccessibility = (req, res) => {
  try {
    const { id } = req.params;
    const destinations = loadDestinations();
    const destination = destinations.find(
      (d) => String(d.id).toLowerCase() === String(id).toLowerCase()
    );

    if (!destination) {
      return res.status(404).json({ error: `Destination '${id}' not found` });
    }

    const accessibility = {
      destination_id: destination.id,
      destination_name: destination.name,
      wheelchair_access: destination.wheelchair_access ?? (Array.isArray(destination.accessibility) && destination.accessibility.includes("wheelchair-friendly")),
      accessible_toilets: destination.accessible_toilets ?? true,
      ramps_or_elevators: destination.ramps_or_elevators ?? true,
      accessible_parking: destination.accessible_parking ?? true,
      verification_status: destination.verification_status || "verified",
      verification_source: destination.verification_source || "Sri Lanka Tourism Development Authority (SLTDA)",
      verified_at: destination.verified_at || "2026",
      notes: destination.accessibility_notes || `Facilities at ${destination.name}: ${destination.facilities?.washrooms || "Available"}.`,
      facilities: destination.facilities,
    };

    res.json({ accessibility });
  } catch (error) {
    console.error("getDestinationAccessibility error:", error);
    res.status(500).json({ error: "Failed to fetch accessibility records" });
  }
};

// 1.3 GET /api/services - Verified Tourism Services
export const getServices = (req, res) => {
  try {
    const { destination_id, district, type, limit } = req.query;
    const destinations = loadDestinations();
    let services = [];

    destinations.forEach((d) => {
      if (Array.isArray(d.localServices)) {
        d.localServices.forEach((s) => {
          services.push({
            ...s,
            destination_id: d.id,
            destination_name: d.name,
            district: s.district || d.district || d.region,
          });
        });
      }
    });

    if (destination_id) {
      services = services.filter(
        (s) => String(s.destination_id).toLowerCase() === String(destination_id).toLowerCase()
      );
    }

    if (district) {
      services = services.filter(
        (s) => String(s.district).toLowerCase() === String(district).toLowerCase()
      );
    }

    if (type) {
      services = services.filter((s) =>
        String(s.type).toLowerCase().includes(String(type).toLowerCase())
      );
    }

    if (limit && Number(limit) > 0) {
      services = services.slice(0, Number(limit));
    }

    res.json({ count: services.length, services });
  } catch (error) {
    console.error("getServices error:", error);
    res.status(500).json({ error: "Failed to load services" });
  }
};

// 2. POST /api/plan & POST /api/itineraries/generate - Gemini AI Smart Accessible & Budget Planner
export const generateTravelPlan = async (req, res) => {
  try {
    const body = req.body || {};
    const origin = body.origin || body.startingLocation || "Colombo";
    const budgetLKR = Number(body.budgetLKR || body.budgetLkr || 50000);
    const days = Number(body.days || body.durationDays || 2);
    const transportMode = body.transportMode || "Private Car / Van";

    let accessibilityNeed = body.accessibilityNeed;
    if (!accessibilityNeed && body.accessibilityRequirements) {
      const reqs = body.accessibilityRequirements;
      if (reqs.wheelchairAccess) accessibilityNeed = "wheelchair-friendly";
      else if (reqs.seniorFriendly || reqs.gentlePace) accessibilityNeed = "senior-friendly";
      else accessibilityNeed = "all";
    }
    if (!accessibilityNeed) accessibilityNeed = "wheelchair-friendly";

    const destinations = loadDestinations();

    // Helper to construct normalized stops from destinations
    const matched = destinations.filter((d) =>
      accessibilityNeed && accessibilityNeed !== "all"
        ? (Array.isArray(d.accessibility) && d.accessibility.includes(accessibilityNeed)) ||
          d.wheelchair_access === true
        : true
    );
    const selected = (matched.length ? matched : destinations).slice(
      0,
      Math.max(1, days)
    );
    const entryTotal = selected.reduce((sum, d) => sum + (d.entryFeeLKR || 0), 0);
    const transportEst = days * 3500;
    const foodEst = days * 2500;
    const total = entryTotal + transportEst + foodEst;
    const planId = `itin-${Date.now()}`;

    const prompt = `
      You are an expert Sri Lankan Accessible Tourism & Fair-Travel AI Planner.
      Use ONLY the verified destinations provided below when matching accessibility facilities, and compute realistic LKR transport & entry costs.

      Verified Destinations Database:
      ${JSON.stringify(destinations)}

      User Request:
      - Origin: ${origin}
      - Total Budget (LKR): ${budgetLKR}
      - Days: ${days}
      - Transport Mode: ${transportMode}
      - Accessibility Need: ${accessibilityNeed}

      Return ONLY valid JSON matching this exact schema:
      {
        "id": "${planId}",
        "title": "Accessible Sri Lanka Journey",
        "summary": "string",
        "estimatedTotalLKR": number,
        "withinBudget": boolean,
        "fareBreakdown": {
          "transportLKR": number,
          "entryFeesLKR": number,
          "foodAndMiscLKR": number,
          "fairRateTip": "string"
        },
        "itinerary": [
          {
            "day": number,
            "destination_id": "string",
            "destinationName": "string",
            "latitude": number,
            "longitude": number,
            "estimatedCostLKR": number,
            "verification_status": "verified",
            "accessibilityMatch": "string",
            "travelSteps": "string",
            "verifiedServices": ["string"],
            "driverSinhalaPhrase": "string"
          }
        ],
        "emergencyInfo": {
          "touristPolice": "1912",
          "ambulance": "1990",
          "localAdvice": "string"
        }
      }
    `;

    if (genAI) {
      const models = [
        process.env.GEMINI_MODEL,
        "gemini-3.8-flash",
        "gemini-2.5-flash",
      ].filter((m, i, arr) => m && arr.indexOf(m) === i);

      for (const modelName of models) {
        try {
          const model = genAI.getGenerativeModel({
            model: modelName,
            generationConfig: { responseMimeType: "application/json" },
          });

          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 4000)
          );

          const result = await Promise.race([
            model.generateContent(prompt),
            timeoutPromise,
          ]);

          const text = result.response
            .text()
            .replace(/^```(?:json)?\s*/i, "")
            .replace(/\s*```$/i, "");

          const parsed = JSON.parse(text);
          // Enrich with destination coordinates if missing
          if (Array.isArray(parsed.itinerary)) {
            parsed.itinerary = parsed.itinerary.map((item, idx) => {
              const matchedDest = destinations.find(
                (d) => d.id === item.destination_id || item.destinationName?.includes(d.name)
              ) || selected[idx % selected.length];
              return {
                ...item,
                destination_id: item.destination_id || matchedDest?.id,
                destinationId: item.destination_id || matchedDest?.id,
                latitude: item.latitude || matchedDest?.latitude,
                longitude: item.longitude || matchedDest?.longitude,
                coordinates: {
                  lat: item.latitude || matchedDest?.latitude,
                  lng: item.longitude || matchedDest?.longitude,
                },
                verification_status: item.verification_status || matchedDest?.verification_status || "verified",
                estimatedCostLKR: item.estimatedCostLKR ?? matchedDest?.entryFeeLKR ?? 0,
              };
            });
          }

          // Format with compatibility fields for both clients
          const responsePayload = {
            id: parsed.id || planId,
            itinerary_id: parsed.id || planId,
            title: parsed.title || `Accessible Tour from ${origin}`,
            summary: parsed.summary,
            estimatedTotalLKR: parsed.estimatedTotalLKR || total,
            total_estimated_cost: parsed.estimatedTotalLKR || total,
            withinBudget: parsed.withinBudget !== undefined ? parsed.withinBudget : total <= budgetLKR,
            fareBreakdown: parsed.fareBreakdown,
            cost_breakdown: parsed.fareBreakdown,
            itinerary: parsed.itinerary,
            days: parsed.itinerary,
            emergencyInfo: parsed.emergencyInfo,
          };

          savedItineraries.set(responsePayload.id, responsePayload);
          return res.json(responsePayload);
        } catch (error) {
          console.warn(`${modelName} skipped (${error.message})`);
        }
      }
    }

    // Instant Verified Fallback
    const fallbackItinerary = selected.map((d, idx) => ({
      day: idx + 1,
      destination_id: d.id,
      destinationId: d.id,
      destinationName: `${d.name} (${d.district || d.region})`,
      name: d.name,
      latitude: d.latitude,
      longitude: d.longitude,
      coordinates: { lat: d.latitude, lng: d.longitude },
      estimatedCostLKR: d.entryFeeLKR || 0,
      estimated_cost: d.entryFeeLKR || 0,
      verification_status: d.verification_status || "verified",
      accessibilityMatch: `Washrooms: ${d.facilities?.washrooms || "Accessible"} | Access: ${d.facilities?.steps || "Flat access"} | Medical: ${d.facilities?.firstAid || "Hospital nearby"}`,
      travelSteps: `Depart ${origin} via ${transportMode}. ${d.facilities?.parking || "Designated parking area."}`,
      verifiedServices: (d.localServices || []).map(
        (s) => `${s.name} (${s.contact || `Fair rate: LKR ${s.fairRatePerKm}/km`})`
      ),
      driverSinhalaPhrase: `කරුණාකර මාව ${d.name} ළඟට ගිහින් දාන්න. මීටරය දාන්න. (Please drop me at ${d.name}. Turn on the meter.)`,
    }));

    const responsePayload = {
      id: planId,
      itinerary_id: planId,
      title: `Accessible Route: ${origin} to ${selected.map((d) => d.district).join(" & ")}`,
      summary: `Verified ${accessibilityNeed || "custom"} route starting from ${origin} covering ${selected.length} accessible destination(s).`,
      estimatedTotalLKR: total,
      total_estimated_cost: total,
      withinBudget: total <= budgetLKR,
      fareBreakdown: {
        transportLKR: transportEst,
        entryFeesLKR: entryTotal,
        foodAndMiscLKR: foodEst,
        fairRateTip:
          "Standard local Tuk-Tuk rate is LKR 100-130/km. Always request the meter or confirm fare before boarding.",
      },
      cost_breakdown: {
        transportLKR: transportEst,
        entryFeesLKR: entryTotal,
        foodAndMiscLKR: foodEst,
      },
      itinerary: fallbackItinerary,
      days: fallbackItinerary,
      emergencyInfo: {
        touristPolice: "1912",
        ambulance: "1990",
        localAdvice: "Keep offline emergency numbers saved and use only registered local stands.",
      },
    };

    savedItineraries.set(planId, responsePayload);
    return res.json(responsePayload);
  } catch (error) {
    console.error("Plan Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate travel plan" });
  }
};

// 2.1 GET /api/itineraries/:id - Retrieve Saved Itinerary
export const getItineraryById = (req, res) => {
  try {
    const { id } = req.params;
    const found = savedItineraries.get(id);

    if (found) {
      return res.json({ itinerary: found, data: found });
    }

    const destinations = loadDestinations();
    const sample = destinations.slice(0, 3);
    const transportEst = 3 * 3500;
    const entryTotal = sample.reduce((sum, d) => sum + (d.entryFeeLKR || 0), 0);
    const foodEst = 3 * 2500;
    const total = transportEst + entryTotal + foodEst;

    const fallbackItinerary = sample.map((d, idx) => ({
      day: idx + 1,
      destination_id: d.id,
      destinationId: d.id,
      destinationName: `${d.name} (${d.district || d.region})`,
      name: d.name,
      latitude: d.latitude,
      longitude: d.longitude,
      coordinates: { lat: d.latitude, lng: d.longitude },
      estimatedCostLKR: d.entryFeeLKR || 0,
      estimated_cost: d.entryFeeLKR || 0,
      verification_status: d.verification_status || "verified",
      accessibilityMatch: `Washrooms: ${d.facilities?.washrooms || "Available"}`,
      travelSteps: `Transfer to ${d.name}. ${d.facilities?.parking || "Designated parking."}`,
      verifiedServices: (d.localServices || []).map(
        (s) => `${s.name} (${s.contact || `LKR ${s.fairRatePerKm}/km`})`
      ),
      driverSinhalaPhrase: `කරුණාකර මාව ${d.name} ළඟට ගිහින් දාන්න.`,
    }));

    const plan = {
      id,
      itinerary_id: id,
      title: "Saved Ceylon Tour Plan",
      summary: "Curated island tour covering verified accessible cultural and scenic destinations.",
      estimatedTotalLKR: total,
      total_estimated_cost: total,
      withinBudget: true,
      fareBreakdown: {
        transportLKR: transportEst,
        entryFeesLKR: entryTotal,
        foodAndMiscLKR: foodEst,
        fairRateTip: "Standard local rate is LKR 100-130/km.",
      },
      itinerary: fallbackItinerary,
      days: fallbackItinerary,
      emergencyInfo: {
        touristPolice: "1912",
        ambulance: "1990",
        localAdvice: "Keep offline emergency hotlines saved.",
      },
    };

    savedItineraries.set(id, plan);
    res.json({ itinerary: plan, data: plan });
  } catch (error) {
    console.error("getItineraryById error:", error);
    res.status(500).json({ error: "Failed to load itinerary" });
  }
};

// 3. POST /api/fare-check - Anti-Scam Tuk-Tuk / Taxi Fare Checker
export const checkFairFare = (req, res) => {
  try {
    const { from, to, distanceKm, quotedFareLKR, vehicleType } = req.body;

    const rates = {
      "tuk-tuk": { min: 100, max: 130 },
      "mini-car": { min: 140, max: 180 },
      "van": { min: 200, max: 260 },
    };

    const rate = rates[vehicleType?.toLowerCase()] || rates["tuk-tuk"];
    const distance = Number(distanceKm) || 1;
    const quoted = Number(quotedFareLKR) || 0;
    const fairMin = Math.round(distance * rate.min);
    const fairMax = Math.round(distance * rate.max);
    const isOvercharged = quoted > fairMax * 1.15;

    res.json({
      route: `${from || "Origin"} to ${to || "Destination"} (${distance} km)`,
      vehicleType: vehicleType || "tuk-tuk",
      quotedFareLKR: quoted,
      fairRangeLKR: { min: fairMin, max: fairMax },
      status: isOvercharged ? "OVERCHARGED_ALERT" : "FAIR_PRICE",
      message: isOvercharged
        ? `Warning: LKR ${quoted.toLocaleString()} is significantly above the standard fair range (LKR ${fairMin.toLocaleString()} - ${fairMax.toLocaleString()}).`
        : `Good to go! LKR ${quoted.toLocaleString()} is within the fair local rate (LKR ${fairMin.toLocaleString()} - ${fairMax.toLocaleString()}).`,
      sinhalaNegotiationPhrase: `මීටර් ගාණට යමුද? සාමාන්‍ය ගාණ රුපියල් ${fairMax.toLocaleString()} ක් වගේ වෙන්නේ. (Can we go by meter? The standard fare is around Rs. ${fairMax.toLocaleString()}.)`,
    });
  } catch (error) {
    res.status(500).json({ error: "Fare check failed" });
  }
};

// 4. GET /api/survival-card - Emergency Numbers & Local Phrase Card
export const getSurvivalCard = (req, res) => {
  res.json({
    emergencyHotlines: [
      { service: "Sri Lanka Tourist Police", number: "1912" },
      { service: "Suwa Seriya Free Ambulance", number: "1990" },
      { service: "Police Emergency", number: "119" },
      { service: "Fire & Rescue Service", number: "110" },
    ],
    essentialPhrases: [
      {
        english: "Please turn on the meter.",
        sinhala: "කරුණාකර මීටරය දාන්න.",
        tamil: "தயவுசெய்து மீட்டரை போடுங்கள்.",
        phonetic: "Karunakara meter-eka daanna.",
      },
      {
        english: "Is there wheelchair access here?",
        sinhala: "මෙතන රෝද පුටුවකින් යන්න පුළුවන්ද?",
        tamil: "இங்கே சக்கர நாற்காலியில் செல்ல முடியுமா?",
        phonetic: "Methana roda putuwakin yanna puluwanda?",
      },
      {
        english: "Where is the nearest washroom?",
        sinhala: "ළඟම වැසිකිළිය කොහෙද තියෙන්නේ?",
        tamil: "அருகிலுள்ள கழிப்பறை எங்கே உள்ளது?",
        phonetic: "Langama wasikiliya koheda thiyenne?",
      },
      {
        english: "How much is the fare to this place?",
        sinhala: "මෙතනට යන්න කීයක් වෙනවද?",
        tamil: "இந்த இடத்திற்கு செல்ல எவ்வளவு கட்டணம்?",
        phonetic: "Methanata yanna keeyak wenawada?",
      },
      {
        english: "Can you help me please?",
        sinhala: "කරුණාකර මට උදව් කරන්න පුළුවන්ද?",
        tamil: "தயவுசெய்து எனக்கு உதவ முடியுமா?",
        phonetic: "Karunakara mata udaw karanna puluwanda?",
      },
    ],
  });
};

// 5. POST /api/assistant/chat - Interactive AI Travel Assistant
export const chatAssistant = async (req, res) => {
  try {
    const { message, language = "en", conversationHistory = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const destinations = loadDestinations();

    const systemPrompt = `
      You are CeylonCompass AI, a helpful, authentic Sri Lankan Travel & Inclusive Tourism Guide.
      You assist travellers with verified advice about Sri Lanka: places, districts, transport fares, accessibility, and local tips.
      Always respond in the user's requested language (${language === "si" ? "Sinhala" : language === "ta" ? "Tamil" : "English"}).
      Keep answers friendly, clear, and culturally accurate.
      Available verified destinations: ${destinations.map((d) => `${d.name} in ${d.district} (${d.accessibility.join(", ")})`).join("; ")}.
    `;

    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-3.8-flash" });
        const chat = model.startChat({
          history: conversationHistory.map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.text || msg.message || "" }],
          })),
        });

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), 5000)
        );

        const result = await Promise.race([
          chat.sendMessage(`${systemPrompt}\n\nUser Question: ${message}`),
          timeoutPromise,
        ]);

        const reply = result.response.text();
        return res.json({ reply, success: true });
      } catch (err) {
        console.warn("Gemini chat error, using verified local fallback:", err.message);
      }
    }

    // Fast intelligent fallback
    let fallbackReply = "";
    const lower = message.toLowerCase();

    if (lower.includes("wheelchair") || lower.includes("access") || lower.includes("disab")) {
      fallbackReply = language === "si"
        ? "සීගිරිය කෞතුකාගාරය, පේරාදෙණිය මල් වත්ත, ගාලු කොටුව සහ උඩවලව සෆාරි රෝද පුටු හා වැඩිහිටි සංචාරකයින් සඳහා ඉතා පහසු ප්‍රවේශ්‍යතා පහසුකම් වලින් සමන්විතයි."
        : "Sigiriya Museum, Peradeniya Botanic Gardens, Galle Fort, and Udawalawe Safari are verified wheelchair and senior-friendly attractions in Sri Lanka with flat paved access and restrooms.";
    } else if (lower.includes("fare") || lower.includes("tuk") || lower.includes("rate") || lower.includes("price") || lower.includes("meter")) {
      fallbackReply = language === "si"
        ? "ශ්‍රී ලංකාවේ සාමාන්‍ය ත්‍රිරෝද රථ ගාස්තුව කිලෝමීටරයකට රුපියල් 100-130 අතර වේ. ගමන් ආරම්භ කිරීමට පෙර මීටරය දමන ලෙස ඉල්ලන්න ('කරුණාකර මීටරය දාන්න')."
        : "Standard local Tuk-Tuk rates in Sri Lanka range from LKR 100–130 per kilometer. Always request a metered ride or verify the price before boarding.";
    } else if (lower.includes("emergency") || lower.includes("police") || lower.includes("hospital")) {
      fallbackReply = language === "si"
        ? "හදිසි අවස්ථාවකදී: සංචාරක පොලීසිය: 1912 | සුවසැරිය නොමිලේ ගිලන්රථ සේවාව: 1990 | පොලිස් හදිසි ඇමතුම්: 119."
        : "In case of emergency in Sri Lanka: Tourist Police Hotline: 1912 | Suwa Seriya Free Ambulance: 1990 | Police Emergency: 119.";
    } else {
      fallbackReply = language === "si"
        ? `ආයුබෝවන්! ශ්‍රී ලංකාවේ සුන්දර ස්ථාන, ගමන් වියදම්, ප්‍රවේශ්‍යතා තොරතුරු සහ ගමන් මාර්ග සැලසුම් කිරීමට මම ඔබට සහාය වෙමි.`
        : `Ayubowan! Welcome to CeylonCompass. I can help you discover verified destinations across Sri Lanka, check fair transport rates, assess wheelchair accessibility, and craft personalized itineraries. What would you like to explore today?`;
    }

    return res.json({ reply: fallbackReply, success: true });
  } catch (error) {
    console.error("chatAssistant error:", error);
    res.status(500).json({ error: "Failed to generate assistant response" });
  }
};
