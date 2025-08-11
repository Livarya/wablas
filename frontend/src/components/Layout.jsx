import React, { useState } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import "../styles/Layout.css";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-background">
      {/* Topbar */}
      <Topbar onToggleSidebar={toggleSidebar} />

      {/* Overlay untuk mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay visible" onClick={closeSidebar}></div>
      )}

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />

      {/* Main content */}
      <main className="layout-main">
        <div className="layout-content">{children}</div>
      </main>
    </div>
  );
}
