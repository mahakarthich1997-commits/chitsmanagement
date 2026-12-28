
import React, { useState, useEffect } from "react";

import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Enquiry from "./Enquiry";
import Enquiries from "./Enquiries";
import Dashboard from "./Dashboard";
import Contact from "./Contact";
import Sidebar from "./Sidebar";
import Customers from "./Customers";
import Payments from "./Payments";
import Reports from "./Reports";
import Profile from "./Profile";
import Settings from "./Settings";
import Login from "./Login";
import ChitGroups from "./ChitsGroups";
import Auction from "./Auction";
import Receipts from "./Receipts";
import Notifications from "./Notifications";
import DueReminder from "./DueReminder";
import ChitPlans from "./ChitPlans";
import "./App.css";
import "./ExtraModules.css";

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  // Login success function
  const handleLogin = () => {
    setActivePage("Dashboard");
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      const blur = Math.min(window.scrollY / 40, 10);
      document.documentElement.style.setProperty("--bg-blur", `${blur}px`);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dashboard / Enquiries click panna page mela pogum
  useEffect(() => {
    if (activePage !== "Home") {
      window.scrollTo(0, 0);
    }
  }, [activePage]);

  return (
    <div>
      <div className="page-bg"></div>

      <Navbar setActivePage={setActivePage} />

      {activePage === "Home" && (
        <>
          <Home />
          <About />
          <ChitPlans />
          <Enquiry />
          <Customers />
          <Reports />
          <Login onLogin={handleLogin} />
          <Contact />
        </>
      )}

      {activePage === "Enquiries" && <Enquiries />}
      {activePage === "Dashboard" && <Dashboard />}
      {activePage === "Customers" && <Customers />}
      {activePage === "Payments" && <Payments />}
      {activePage === "ChitsGroups" && <ChitGroups />}
      {activePage === "Reports" && <Reports />}
      {activePage === "Settings" && <Settings />}
      {activePage === "Profile" && <Profile />}
      {activePage === "About" && <About />}
      {activePage === "Contact" && <Contact />}
      {activePage === "Auction" && <Auction />}
      {activePage === "Receipts" && <Receipts />}
      {activePage === "Notifications" && <Notifications />}
      {activePage === "DueReminder" && <DueReminder />}

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </div>
  );
}

export default App;
