// eslint-disable-next-line no-unused-vars
import React from "react";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <nav className="top-navbar">
      {/* Left Menu Button */}
      <button className="menu-toggle-btn">
        <Menu size={20} color="#64748b" />
      </button>

      {/* Right Actions Section */}
      <div className="navbar-actions">
        {/* Centered/Right Search Box */}
        <div className="navbar-search-box">
          <input type="text" placeholder="Search here..." />
          <Search size={16} color="#94a3b8" className="search-icon" />
        </div>

        {/* Notification Bell with Badge */}
        <div className="notification-icon-container">
          <Bell size={22} color="#64748b" />
          <span className="notification-badge">3</span>
        </div>

        {/* Profile Dropdown */}
        <div className="navbar-profile-dropdown">
          <img 
            src="data:image/png;base64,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" 
            alt="Admin" 
            className="navbar-avatar" 
          />
          <span className="navbar-username">Admin User</span>
          <ChevronDown size={14} color="#64748b" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;