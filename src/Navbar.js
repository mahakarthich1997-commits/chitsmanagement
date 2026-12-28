
import React, { useState } from "react";

function Navbar({ setActivePage }) {
  const [open, setOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const go = (page) => {
    setActivePage(page);
    setOpen(false);
    setAdminOpen(false);
  };

  const adminItems = [
    { name: "Customers", page: "Customers" },
    { name: "Payments", page: "Payments" },
    { name: "Chit Groups", page: "ChitsGroups" },
    { name: "Auction Management", page: "Auction" },
    { name: "Receipt Generator", page: "Receipts" },
    { name: "Notifications", page: "Notifications" },
    { name: "Due Reminder", page: "DueReminder" },
    { name: "Reports", page: "Reports" },
    { name: "Settings", page: "Settings" },
    { name: "Profile", page: "Profile" }
  ];

  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-icon">₹</div>
        <div>
          <h2>Karur Kauveri Chits</h2>
          <p>Trusted Chit Fund Services</p>
        </div>
      </div>

      <div className={open ? "nav-links open" : "nav-links"}>

        <a href="#home" onClick={() => go("Home")}>Home</a>
        <a href="#about" onClick={() => go("Home")}>About</a>
        <a href="#plans" onClick={() => go("Home")}>Chit Plans</a>
        <a href="#contact" onClick={() => go("Home")}>Contact</a>

        <button className="nav-btn" onClick={() => go("Dashboard")}>
          Dashboard
        </button>

        <button className="nav-btn" onClick={() => go("Enquiries")}>
          Enquiries
        </button>

        <div className="admin-dropdown">
          <button
            className="nav-btn"
            onClick={() => setAdminOpen(!adminOpen)}
          >
            Admin Modules ▾
          </button>

          {adminOpen && (
            <div className="admin-dropdown-menu">
              {adminItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => go(item.page)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      <a href="tel:9626175311" className="nav-contact">
        ☎ 9626175311
      </a>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

    </nav>
  );
}

export default Navbar;
