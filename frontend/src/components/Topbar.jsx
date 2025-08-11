import React from "react";
import "../styles/Topbar.css";
import logo from "../assets/logo.png";

export default function Topbar({ onToggleSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="btn-toggle" onClick={onToggleSidebar}>
          ☰
        </button>
      </div>

      <div className="topbar-center">
        <img src={logo} alt="Logo" className="topbar-logo" />
      </div>

      <div className="topbar-right">
        <div className="user">👤 Admin</div>
      </div>
    </header>
  );
}
