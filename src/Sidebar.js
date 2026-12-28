
import React from "react";
import "./Sidebar.css";

function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {

  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Customers", icon: "👥" },
    { name: "Payments", icon: "💳" },
    { name: "ChitsGroups", icon: "🏦" },
    { name: "Enquiries", icon: "📩" },
    { name: "Reports", icon: "📊" },
    { name: "Settings", icon: "⚙️" },
    { name: "Profile", icon: "🏢" },
    { name: "Home", icon: "🏠" },
    { name: "About", icon: "ℹ️" },
    { name: "Plans", icon: "💰" },
    { name: "Contact", icon: "📞" }
  ];

  return (
    <>
      {/* Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-closed"}`}>

        <div className="sidebar-logo">
          <h2>KKC</h2>
          <p>Karur Kauveri Chits</p>
        </div>

        <div className="sidebar-menu">
          <h4>MAIN MENU</h4>

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "sidebar-item active"
                  : "sidebar-item"
              }
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}

          {/* NEW MODULES */}

          <button
            className={activePage === "Auction" ? "sidebar-item active" : "sidebar-item"}
            onClick={() => setActivePage("Auction")}
          >
            <span>🔨</span>
            Auction Management
          </button>

          <button
            className={activePage === "Receipts" ? "sidebar-item active" : "sidebar-item"}
            onClick={() => setActivePage("Receipts")}
          >
            <span>🧾</span>
            Receipt Generator
          </button>

          <button
            className={activePage === "Notifications" ? "sidebar-item active" : "sidebar-item"}
            onClick={() => setActivePage("Notifications")}
          >
            <span>🔔</span>
            Notifications
          </button>

          <button
            className={activePage === "DueReminder" ? "sidebar-item active" : "sidebar-item"}
            onClick={() => setActivePage("DueReminder")}
          >
            <span>⏰</span>
            Due Reminder
          </button>

        </div>

        <div className="sidebar-footer">
          <p>© 2026 KKC</p>
          <small>Management System</small>
        </div>

      </div>
    </>
  );
}

export default Sidebar;