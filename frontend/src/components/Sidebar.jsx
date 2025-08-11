import React from "react";
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-inner">
        <div className="sidebar-top">
          <div className="sidebar-toggle-row">
            <button className="btn-close" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/laporan" className="nav-item" onClick={onClose}>
            📄 <span className="nav-text">Input Laporan</span>
          </Link>
          <Link to="/laporan-list" className="nav-item" onClick={onClose}>
            📋 <span className="nav-text">Daftar Laporan</span>
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <small>v1.0</small>
        </div>
      </div>
    </aside>
  );
}
