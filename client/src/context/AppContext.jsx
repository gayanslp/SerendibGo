import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccessibilityFilters, setSelectedAccessibilityFilters] = useState({
    wheelchairAccess: false,
    accessibleToilets: false,
    rampsOrElevators: false,
    accessibleParking: false,
    verifiedOnly: false,
  });
  const [activeItinerary, setActiveItinerary] = useState(null);

  const value = useMemo(
    () => ({
      searchQuery,
      setSearchQuery,
      selectedAccessibilityFilters,
      setSelectedAccessibilityFilters,
      activeItinerary,
      setActiveItinerary,
    }),
    [searchQuery, selectedAccessibilityFilters, activeItinerary]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
