import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import AddProductPage from "./pages/AddProductPage";
import ProductPage from "./pages/ProductPage";
import SearchPage from "./pages/SearchPage";
import AppContextProvider from "./context/AppContext";

function App() {
  return (
    // Router handles all client-side navigation
    <Router>
      <AppContextProvider>
        <div>
            {/* navigation bar at the top of every page */}
          <Navbar />
          {/* define all routes for the app */}
          <Routes>
            {/* home / landing page */}

            <Route path="/" element={<LandingPage />} />
            {/* form page to add a product */}
            <Route path="/add" element={<AddProductPage />} />
            {/* product page showing a single product */}
            <Route path="/products/:id" element={<ProductPage />} />
            {/* search page for filtering products */}
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </div>
      </AppContextProvider>
    </Router>
  );
}

export default App;

