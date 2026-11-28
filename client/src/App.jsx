import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { AppProvider } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import AccessibilityAssistantPage from './pages/AccessibilityAssistantPage';
import DashboardPage from './pages/DashboardPage';
import DestinationDetailsPage from './pages/DestinationDetailsPage';
import DestinationExplorerPage from './pages/DestinationExplorerPage';
import LandingPage from './pages/LandingPage';
import ModulePlaceholderPage from './pages/ModulePlaceholderPage';
import TripPlannerPage from './pages/TripPlannerPage';

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/destinations" element={<DestinationExplorerPage />} />
              <Route path="/destinations/:id" element={<DestinationDetailsPage />} />
              <Route path="/trip-planner" element={<TripPlannerPage />} />
              <Route path="/trip-planner/:id" element={<TripPlannerPage />} />
              <Route path="/accessibility" element={<AccessibilityAssistantPage />} />
              <Route
                path="/map"
                element={
                  <ModulePlaceholderPage
                    titleKey="nav.map"
                    phaseLabel="Phase 5 — Interactive Tourism Map"
                  />
                }
              />
              <Route
                path="/assistant"
                element={
                  <ModulePlaceholderPage
                    titleKey="nav.assistant"
                    phaseLabel="Phase 6 — AI Travel Assistant"
                  />
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </LanguageProvider>
  );
}
