import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import CardPage from "./pages/CardPage";

function App() {
  return (
    <Router>
      <div className="app-root">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/card/:id" element={<CardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
