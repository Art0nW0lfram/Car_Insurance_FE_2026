import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "styled-components";

import { Layout } from "./components/Layout";
import { Owners } from "./pages/Owners";
import { OwnerDetails } from "./pages/OwnerDetails";
import { OwnerCars } from "./pages/OwnerCars";
import { Cars } from "./pages/Cars";
import { CarDetails } from "./pages/CarDetails";
import { About } from "./pages/About";
// Vom crea acest fișier imediat
import { Dashboard } from "./pages/Dashboard/Dashboard"; 
import { ROUTE_PATHS } from "./constants/routes";
import { GlobalStyle } from "./theme/GlobalStyles";
import {
  darkTheme,
  lightTheme,
  type ThemeMode,
} from "./theme/theme";

function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem("app-theme");
    return (savedTheme as ThemeMode) || "light";
  });

  useEffect(() => {
    localStorage.setItem("app-theme", themeMode);
  }, [themeMode]);

  const selectedTheme = themeMode === "dark" ? darkTheme : lightTheme;
  
  const toggleTheme = () => {
    setThemeMode((currentThemeMode) =>
      currentThemeMode === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeProvider theme={selectedTheme}>
      <GlobalStyle />
      <Layout
        themeMode={themeMode}
        onThemeToggle={toggleTheme}
      >
        <Routes>
          {/* Redirect automat de pe / către /dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Noua rută pentru Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />
          
          <Route path={ROUTE_PATHS.OWNERS} element={<Owners />} />
          <Route path={ROUTE_PATHS.ADD_OWNER} element={<OwnerDetails />} />
          <Route path={ROUTE_PATHS.OWNER_CARS} element={<OwnerCars />} />
          <Route path={ROUTE_PATHS.CARS} element={<Cars />} />
          <Route path={ROUTE_PATHS.ADD_CAR} element={<CarDetails />} />
          <Route path={ROUTE_PATHS.VIEW_CAR} element={<CarDetails />} />
          <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
        </Routes>
      </Layout>
    </ThemeProvider>
  );
}

export default App;