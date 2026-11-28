# 🧭 CeylonCompass (Ceylon Tours)

> **AI-Powered Fair-Rate & Accessible Tourism Platform for Sri Lanka**  
> *Discover Sri Lanka your way — accessible, verified, budget-conscious, and culturally connected.*

---

## 📌 Problem & Solution

### The Problem
Sri Lanka is a premier global destination, yet independent travelers, seniors, and tourists with disabilities face severe systemic hurdles:
- **Lack of Reliable Accessibility Data:** Wheelchair ramps, accessible washrooms, and elevator availability at heritage sites (e.g., Sigiriya, Temple of the Tooth) are rarely documented accurately, leading to wasted journeys and safety hazards.
- **Fair Fare & Price Gouging:** Tourists are frequently overcharged by unmetered local transport and informal guides due to a lack of transparent local price benchmarks in Sri Lankan Rupees (LKR).
- **Communication Barriers:** Language divides between foreign travelers and local drivers make it difficult to negotiate metered fares or convey specific accessibility assistance.

### The Solution
**CeylonCompass** is a full-stack, AI-augmented smart travel platform that pairs **Google Gemini AI** with a **curated, SLTDA-aligned Sri Lankan tourism and accessibility database**:
- Generates **custom, day-by-day accessible itineraries** calibrated to real LKR budgets, traveler mobility needs, and regional hubs.
- Visualizes route journeys with **interactive Leaflet maps**, numbered destination pins, and transit steps.
- Equips tourists with **1-click Sinhala driver translation phrases** and **Fair-Fare Tuk-Tuk rate benchmarks** to eliminate unfair pricing.
- Provides immediate 1-tap access to **national emergency services** (1912 Tourist Police & 1990 Suwa Seriya Ambulance).

---

## 🚀 Implemented Features

### 1. 🤖 AI Smart Accessible Trip Planner (`/trip-planner`, `/trip-planner/:id`)
- **Intelligent Prompt Engineering:** Leverages Gemini AI to generate structured itineraries factoring in origin hub, days, LKR budget, transport mode, and specific accessibility requirements (wheelchairs, ramps, gentle pace, accessible washrooms).
- **Resilient Fallback Engine:** Features zero-downtime offline fallback algorithms that curate instant verified plans if AI rate-limits or timeouts occur.
- **Fair-Cost Breakdown:** Live breakdown of estimated Transport costs, Site Entry fees, and Daily Misc/Food with local fair rate tips.
- **Driver Translation Cards:** 1-click clipboard copy of phonetic and Sinhala instructions (e.g., *"කරුණාකර මාව සීගිරිය ළඟට ගෙනියන්න. මීටරය දාන්න."*) to communicate directly with local drivers.
- **Interactive Route Map:** Visualizes stops using React-Leaflet with connected route polyline paths and GPS-calibrated pins.
- **Shareable Plans:** Itineraries can be shared or retrieved anytime via unique ID lookups.

### 2. 🏛️ Verified Destinations Directory (`/destinations`, `/destinations/:id`)
- Curated database of iconic Sri Lankan destinations across Cultural Triangle, Central Highlands, Southern Coast, and Eastern Province.
- Granular accessibility audits: wheelchair friendliness, washroom readiness, first-aid proximity, step counts, and parking details.
- Comprehensive search and filtering by region, interest category, and verified status.

### 3. ♿ Accessibility Hub (`/accessibility`)
- Dedicated portal designed for travelers with mobility challenges, seniors, and families with strollers.
- Transparent reporting of facility accessibility verified against SLTDA benchmarks.

### 4. 🗺️ Interactive Island Explorer (`/map`)
- Fullscreen Leaflet map integration displaying destinations island-wide with real-time coordinate plotting, category icons, and detail popups.

### 5. 🚖 Fair Fare Checker & Safety Cards (`/dashboard`, `/assistant`)
- Transparent LKR/km calculation metrics for three-wheelers (Tuk-Tuks) and private vans to prevent tourist exploitation.
- Essential offline-friendly traveler survival guidelines, cultural etiquette tips, and 24/7 hotline buttons.

### 6. 🌐 Multilingual Support (i18n)
- Tri-lingual support: **English**, **සිංහල (Sinhala)**, and **தமிழ் (Tamil)** for an inclusive local and international experience.

---

## 💻 Tech Stack & Architecture

### **Backend (`/server`)**
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js 5.x
- **AI Engine:** Google Gemini AI via `@google/generative-ai` SDK (`gemini-2.5-flash`, `gemini-1.5-flash`)
- **Middleware & Utilities:** CORS, Dotenv, Nodemon
- **Data Architecture:** Embedded JSON database of audited Sri Lankan destinations, coordinates, and local services.

### **Frontend (`/Client`)**
- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (theme variables, responsive grid, bespoke color palettes `ocean`, `sand`, `tropical`, `cinnamon`)
- **Icons:** Lucide React
- **Mapping:** Leaflet & React-Leaflet (OpenStreetMap tiles, custom HTML DivIcons, dynamic polyline bounds)
- **Routing:** React Router DOM v7
- **HTTP Client:** Axios (centralized client with response normalization)
- **Localization:** Custom high-performance dictionary i18n engine

---

## ⚙️ Setup and Run Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [Git](https://git-scm.com/)
- A Google Gemini API Key ([Google AI Studio](https://aistudio.google.com/))

### 1. Clone the Repository
```bash
git clone https://github.com/gayanslp/SerendibGo.git
cd SerendibGo
```

### 2. Setup & Run the Backend Server
```bash
# Navigate to the server folder
cd server

# Install dependencies
npm install

# Configure environment variables
# Create a .env file with:
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Start the server (runs on http://localhost:5000)
npm run dev
```

### 3. Setup & Run the Frontend Client
```bash
# In a new terminal, navigate to the Client folder
cd Client

# Install dependencies
npm install

# Configure client environment variables
# Create a .env file with:
VITE_API_BASE_URL=http://localhost:5000/api

# Start the development server (runs on http://localhost:5173)
npm run dev
```

### 4. Build for Production
```bash
cd Client
npm run build
```

---

## 👥 Individual Contributions

- **Backend Development & AI Engineering:**
  - Designed and implemented REST API architecture in Express.js.
  - Engineered prompt templates and structured JSON response schemas for Google Gemini AI.
  - Built the local destinations, accessibility attributes, and fair-fare calculation dataset.
  - Implemented timeout racing, resilient error handling, and zero-downtime fallback planning logic.
- **Frontend Development & UI/UX Design:**
  - Designed responsive and accessible user interfaces using React 19 and Tailwind CSS v4.
  - Integrated Leaflet dynamic route plotting, custom pin icons, and interactive popups.
  - Implemented the tri-lingual localization system (English / Sinhala / Tamil).
  - Built the stateful Trip Planner form, budget sliders, and responsive accessibility filters.
- **Collaborative Full-Stack Integration:**
  - Merged and synchronized backend endpoints with frontend Axios services.
  - Resolved payload schema matching, response unwrap normalization, and multi-platform Git casing issues.

---

## 🛠️ External Resources & AI Tools Used

- **Google Gemini API (`@google/generative-ai`):** Used for generative trip planning, contextual travel rationale, and Sinhala phonetic phrasing.
- **OpenStreetMap & Leaflet:** Base cartography tiles and interactive map coordinate visualization.
- **Lucide Icons:** Accessible UI iconography throughout all navigation, cards, and forms.
- **Sri Lanka Tourism Development Authority (SLTDA) Standards:** Reference guidelines for accessibility auditing, district categorization, and official tourist police hotlines.
- **Google Antigravity Agent:** Used during development for full-stack debugging, multi-environment PowerShell command execution, response normalization fixes, and code review.

---

## ⚠️ Known Limitations

1. **Static Destination Seed:** While the destination catalog contains major Sri Lankan hubs with verified accessibility facilities, expanding to lesser-known rural sites currently requires manual auditing and database expansion.
2. **Dynamic Live Traffic:** Route travel durations are currently calculated based on regional transit standards; real-time Google Maps traffic congestion data is not yet integrated.
3. **Public Transit Real-time Feeds:** Sri Lanka Railways and SLTB buses do not currently expose live real-time GPS APIs; schedules are based on standard operational transit tables.

---

## 🏆 MLH Hack Day Submission Notice

> **Official Notice:**  
> For an official MLH Hack Day, teams must also submit via the designated OrganizerHQ Challenges page. Only work completed by the deadline will be evaluated. Late submissions are ineligible unless an organiser-verified technical issue prevented timely submission of that version. No extra development time is allowed without an announced event-wide extension.
