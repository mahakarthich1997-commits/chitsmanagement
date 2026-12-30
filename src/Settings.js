
import React, { useState } from "react";
import "./Settings.css";

function Settings() {
  const defaultSettings = {
    companyName: "Karur Kauveri Chits",
    phone: "9626175311",
    currency: "INR",
    dateFormat: "DD/MM/YYYY",
    theme: "Light",
    emailNotifications: true,
    smsNotifications: true,
    paymentNotifications: true,
  };

  // GET SETTINGS FROM LOCAL STORAGE
  const [settings, setSettings] = useState(() => {
    try {
      const savedData = localStorage.getItem("settings");

      return savedData
        ? { ...defaultSettings, ...JSON.parse(savedData) }
        : defaultSettings;
    } catch (error) {
      return defaultSettings;
    }
  });

  const [saved, setSaved] = useState(false);

  // HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });

    setSaved(false);
  };

  // SAVE SETTINGS
  const saveSettings = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(settings.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    try {
      localStorage.setItem("settings", JSON.stringify(settings));

      setSaved(true);
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Settings save error:", error);
      alert("Unable to save settings. Please try again.");
    }
  };

  // RESET SETTINGS
  const resetSettings = () => {
    if (window.confirm("Reset all settings to default?")) {
      localStorage.setItem("settings", JSON.stringify(defaultSettings));

      setSettings(defaultSettings);
      setSaved(true);

      alert("Settings reset successfully!");
    }
  };

  return (
    <div className={`settings-page ${settings.theme === "Dark" ? "dark-theme" : ""}`}>

      {/* HEADER */}

      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your application preferences</p>
        </div>

        <span className="settings-header-icon">⚙️</span>
      </div>

      <form onSubmit={saveSettings}>

        {/* COMPANY SETTINGS */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <span>🏢</span>
            <div>
              <h2>Company Settings</h2>
              <p>Manage your company information</p>
            </div>
          </div>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Contact Number</label>
              <input
                type="tel"
                name="phone"
                maxLength="10"
                value={settings.phone}
                onChange={handleChange}
                required
              />
            </div>

          </div>
        </div>

        {/* GENERAL SETTINGS */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <span>🌐</span>
            <div>
              <h2>General Preferences</h2>
              <p>Customize currency and date format</p>
            </div>
          </div>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Currency</label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="INR">Indian Rupee (₹)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Date Format</label>
              <select
                name="dateFormat"
                value={settings.dateFormat}
                onChange={handleChange}
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Appearance Theme</label>
              <select
                name="theme"
                value={settings.theme}
                onChange={handleChange}
              >
                <option value="Light">Light Mode</option>
                <option value="Dark">Dark Mode</option>
              </select>
            </div>

          </div>
        </div>

        {/* NOTIFICATION SETTINGS */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <span>🔔</span>
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to enable</p>
            </div>
          </div>

          <div className="notification-list">

            <div className="notification-item">
              <div>
                <h3>Email Notifications</h3>
                <p>Receive updates through email</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />
                <span className="switch-slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div>
                <h3>SMS Notifications</h3>
                <p>Receive updates through SMS</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  name="smsNotifications"
                  checked={settings.smsNotifications}
                  onChange={handleChange}
                />
                <span className="switch-slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div>
                <h3>Payment Notifications</h3>
                <p>Enable payment-related alerts</p>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  name="paymentNotifications"
                  checked={settings.paymentNotifications}
                  onChange={handleChange}
                />
                <span className="switch-slider"></span>
              </label>
            </div>

          </div>
        </div>

        {/* ACTION BUTTONS */}

        <div className="settings-actions">
          <button type="submit" className="settings-save">
            💾 Save Settings
          </button>

          <button
            type="button"
            className="settings-reset"
            onClick={resetSettings}
          >
            Reset
          </button>
        </div>

        {saved && (
          <p className="settings-success">
            ✓ Settings saved successfully!
          </p>
        )}

      </form>
    </div>
  );
}

export default Settings;