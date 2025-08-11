import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Laporan from "./pages/Laporan";
import LaporanList from "./pages/LaporanList";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/laporan" replace />} />
        <Route path="/laporan" element={<Laporan />} />
        <Route path="/laporan-list" element={<LaporanList />} />
      </Routes>
    </Router>
  );
}
