import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    document.body.classList.toggle("dark-theme", nextDark);
    document.body.classList.toggle("light-theme", !nextDark);
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand + Toggle row */}
      <div className="brand" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden', minWidth: 0 }}>
          <span className="brand-logo material-symbols-outlined text-gold" style={{ flexShrink: 0 }}>school</span>
          <div className="brand-text" style={{ minWidth: 0 }}>
            <h1 style={{ whiteSpace: 'nowrap' }}>BoilerHub</h1>
            <span className="brand-sub" style={{ whiteSpace: 'nowrap' }}>Purdue MEM Portal</span>
          </div>
        </div>
        <button 
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
            {collapsed ? 'chevron_right' : 'chevron_left'}
          </span>
        </button>
      </div>

      <nav className="nav-menu mt-4">
        <div className="nav-category"><span className="sidebar-section-title">Overview</span></div>
        <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} end>
          <span className="material-symbols-outlined">dashboard</span>
          <span>Dashboard</span>
        </NavLink>

        <div className="nav-category"><span className="sidebar-section-title">Nutrition</span></div>
        <NavLink to="/planner" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">calendar_month</span>
          <span>Meal Planner</span>
        </NavLink>
        <NavLink to="/recipes" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">menu_book</span>
          <span>Recipe Book</span>
        </NavLink>
        <NavLink to="/groceries" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">shopping_cart</span>
          <span>Grocery List</span>
        </NavLink>

        <div className="nav-category"><span className="sidebar-section-title">Academics</span></div>
        <NavLink to="/academics" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">auto_stories</span>
          <span>Class Hub</span>
        </NavLink>
        <NavLink to="/calendar" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">date_range</span>
          <span>Calendar</span>
        </NavLink>

        <div className="nav-category"><span className="sidebar-section-title">Finances</span></div>
        <NavLink to="/expenses" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">payments</span>
          <span>Expense Ledger</span>
        </NavLink>

        <div className="nav-category"><span className="sidebar-section-title">Career</span></div>
        <NavLink to="/jobs" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="material-symbols-outlined">work</span>
          <span>Job Tracker</span>
        </NavLink>
      </nav>
      
      {/* Footer with user info + theme toggle */}
      <div className="sidebar-footer" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
        <div className="user-info" style={{ overflow: 'hidden', minWidth: 0 }}>
          <span className="user-name" style={{ fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Rishith Ramakrishnan</span>
          <span className="user-status" style={{ fontSize: '10px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>rishith@purdue.edu</span>
        </div>
      </div>
    </aside>
  );
}
