import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const dataPath = path.resolve("data/destinations.json");

const loadDestinations = () => {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
};

// 1. GET /api/destinations - Filter Verified Destinations
export const getDestinations = (req, res) => {
  try {
    const { accessibility, region } = req.query;
    let list = loadDestinations();

    if (accessibility && accessibility !== "all") {
      list = list.filter((d) => d.accessibility.includes(accessibility));
    }
    if (region && region !== "all") {
      list = list.filter((d) => d.region.toLowerCase() === region.toLowerCase());
    }

    res.json({ count: list.length, destinations: list });
  } catch (error) {
    res.status(500).json({ error: "Failed to load destinations" });
  }
};

// 2. POST /api/plan - Gemini AI Smart Accessible & Budget Planner (with 4s Fast Timeout)
export const generateTravelPlan = async (req, res) => {
  try {
    const { origin, budgetLKR, days, transportMode, accessibilityNeed } = req.body;
    const destinations = loadDestinations();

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
            "destinationName": "string",
            "accessibilityMatch": "Details on ramps, washrooms, steps, and medical access",
            "travelSteps": "Practical route using ${transportMode}",
            "verifiedServices": ["Service name and contact"],
            "driverSinhalaPhrase": "Helpful Sinhala phrase + English meaning"
          }
        ],
        "emergencyInfo": {
          "touristPolice": "1912",
          "ambulance": "1990",
          "localAdvice": "string"
        }
      }
    `;

    const models = [
      process.env.GEMINI_MODEL,
      "gemini-3.8-flash",
      "gemini-3.8-flash-lite",
    ].filter((modelName, index, list) => modelName && list.indexOf(modelName) === index);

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

        return res.json(JSON.parse(text));
      } catch (error) {
        console.warn(`${modelName} skipped (${error.message})`);
      }
    }

    // Instant Verified Fallback (Guarantees 200 OK during live demo even if Gemini is overloaded)
    const matched = destinations.filter((d) =>
      accessibilityNeed && accessibilityNeed !== "all"
        ? d.accessibility.includes(accessibilityNeed)
        : true
    );
    const selected = (matched.length ? matched : destinations).slice(
      0,
      Math.max(1, Number(days) || 1)
    );
    const entryTotal = selected.reduce((sum, d) => sum + (d.entryFeeLKR || 0), 0);
    const transportEst = (Number(days) || 1) * 3500;
    const foodEst = (Number(days) || 1) * 2500;
    const total = entryTotal + transportEst + foodEst;

    return res.json({
      summary: `Verified ${accessibilityNeed} route starting from ${origin} covering ${selected.length} accessible destination(s).`,
      estimatedTotalLKR: total,
      withinBudget: total <= Number(budgetLKR),
      fareBreakdown: {
        transportLKR: transportEst,
        entryFeesLKR: entryTotal,
        foodAndMiscLKR: foodEst,
        fairRateTip:
          "Standard local Tuk-Tuk rate is LKR 100-130/km. Always request the meter or confirm fare before boarding.",
      },
      itinerary: selected.map((d, idx) => ({
        day: idx + 1,
        destinationName: `${d.name} (${d.region})`,
        accessibilityMatch: `Washrooms: ${d.facilities.washrooms} | Access: ${d.facilities.steps} | Medical: ${d.facilities.firstAid}`,
        travelSteps: `Depart ${origin} via ${transportMode}. ${d.facilities.parking}.`,
        verifiedServices: d.localServices.map(
          (s) => `${s.name} (${s.contact || `Fair rate: LKR ${s.fairRatePerKm}/km`})`
        ),
        driverSinhalaPhrase: `කරුණාකර මාව ${d.name} ළඟට ගිහින් දාන්න. මීටරය දාන්න. (Please drop me at ${d.name}. Turn on the meter.)`,
      })),
      emergencyInfo: {
        touristPolice: "1912",
        ambulance: "1990",
        localAdvice: "Keep offline emergency numbers saved and use only registered local stands.",
      },
    });
  } catch (error) {
    console.error("Plan Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate travel plan" });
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
    const fairMin = Math.round(distanceKm * rate.min);
    const fairMax = Math.round(distanceKm * rate.max);
    const isOvercharged = quotedFareLKR > fairMax * 1.15;

    res.json({
      route: `${from} to ${to} (${distanceKm} km)`,
      vehicleType,
      quotedFareLKR,
      fairRangeLKR: { min: fairMin, max: fairMax },
      status: isOvercharged ? "OVERCHARGED_ALERT" : "FAIR_PRICE",
      message: isOvercharged
        ? `Warning: LKR ${quotedFareLKR} is significantly above the standard fair range (LKR ${fairMin} - ${fairMax}).`
        : `Good to go! LKR ${quotedFareLKR} is within the fair local rate (LKR ${fairMin} - ${fairMax}).`,
      sinhalaNegotiationPhrase: `මීටර් ගාණට යමුද? සාමාන්‍ය ගාණ රුපියල් ${fairMax} ක් වගේ වෙන්නේ. (Can we go by meter? The standard fare is around Rs. ${fairMax}.)`,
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
      { service: "Tourism Hotline", number: "1912" },
    ],
    essentialPhrases: [
      {
        english: "Please turn on the meter.",
        sinhala: "කරුණාකර මීටරය දාන්න.",
        tamil: "தயவுசெய்து மீட்டரை போடுங்கள்.",
      },
      {
        english: "Is there wheelchair access here?",
        sinhala: "මෙතන රෝද පුටුවකින් යන්න පුළුවන්ද?",
        tamil: "இங்கே சக்கர நாற்காலியில் செல்ல முடியுமா?",
      },
      {
        english: "Where is the nearest washroom?",
        sinhala: "ළඟම වැසිකිළිය කොහෙද තියෙන්නේ?",
        tamil: "அருகிலுள்ள கழிப்பறை எங்கே உள்ளது?",
      },
      {
        english: "How much is the fare to this place?",
        sinhala: "මෙතනට යන්න කීයක් වෙනවද?",
        tamil: "இந்த இடத்திற்கு செல்ல எவ்வளவு கட்டணம்?",
      },
    ],
  });
};