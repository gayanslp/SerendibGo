import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { AppProvider } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import AccessibilityAssistantPage from './pages/AccessibilityAssistantPage';
import AccessibilityPage from './pages/AccessibilityPage';
import AssistantPage from './pages/AssistantPage';
import DashboardPage from './pages/DashboardPage';
import DestinationDetailsPage from './pages/DestinationDetailsPage';
import DestinationExplorerPage from './pages/DestinationExplorerPage';
import LandingPage from './pages/LandingPage';
import TripPlannerPage from './pages/TripPlannerPage';
import TourismMapPage from './pages/TourismMapPage';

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
              <Route path="/fair-travel" element={<AccessibilityPage />} />
              <Route path="/map" element={<TourismMapPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </LanguageProvider>
  );
}
