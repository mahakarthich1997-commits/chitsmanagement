

import React, { useState } from "react";
import "./Profile.css";
import kaveryLogo from "./images/logo.png";

function Profile() {
  const defaultProfile = {
    company: "Karur Kauveri Chits",
    owner: "Karthick",
    phone: "9626175311",
    email: "karurkavery@gmail.com",
    address: "Karur, Tamil Nadu",
    website: "",
    description: "Your Trusted Financial Partner",
  };

  // GET PROFILE FROM LOCAL STORAGE
  const [profile, setProfile] = useState(() => {
    try {
      const savedData = localStorage.getItem("profile");
      return savedData
        ? { ...defaultProfile, ...JSON.parse(savedData) }
        : defaultProfile;
    } catch (error) {
      return defaultProfile;
    }
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // INPUT CHANGE
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setSaved(false);
  };

  // SAVE PROFILE IN LOCAL STORAGE
  const saveProfile = (profileData) => {
    setLoading(true);

    try {
      localStorage.setItem(
        "profile",
        JSON.stringify(profileData)
      );

      setProfile(profileData);
      setSaved(true);

      return true;

    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Unable to save profile. Please try again.");
      return false;

    } finally {
      setLoading(false);
    }
  };

  // SAVE BUTTON
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(profile.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    const success = saveProfile(profile);

    if (success) {
      alert("Profile updated successfully!");
    }
  };

  // RESET PROFILE
  const resetProfile = () => {
    if (window.confirm("Reset profile details?")) {
      const success = saveProfile(defaultProfile);

      if (success) {
        alert("Profile reset successfully!");
      }
    }
  };

  return (
    <div className="profile-page">

      <div className="profile-heading">
        <div>
          <h1>Company Profile</h1>
          <p>Manage your business information</p>
        </div>

        <span className="profile-heading-icon">🏢</span>
      </div>

      <div className="profile-layout">

        {/* COMPANY PROFILE PREVIEW */}

        <div className="profile-preview">

          <div className="profile-cover">
            <img src={kaveryLogo} alt="Kavery Chits Logo" />
          </div>

          <h2>{profile.company}</h2>

          <p className="profile-owner">
            {profile.owner}
          </p>

          <span className="profile-trust">
            ✓ Trusted Business
          </span>

          <div className="profile-details">

            <div>
              <span>📞</span>
              <p>{profile.phone}</p>
            </div>

            <div>
              <span>📧</span>
              <p>{profile.email || "Email not added"}</p>
            </div>

            <div>
              <span>📍</span>
              <p>{profile.address}</p>
            </div>

            <div>
              <span>🌐</span>
              <p>{profile.website || "Website not added"}</p>
            </div>

          </div>
        </div>

        {/* EDIT PROFILE */}

        <div className="profile-edit">

          <div className="profile-edit-heading">
            <h2>Edit Business Details</h2>
            <p>Update your company information</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={profile.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Owner Name</label>
                <input
                  type="text"
                  name="owner"
                  value={profile.owner}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  maxLength="10"
                  value={profile.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label>Website</label>
                <input
                  type="text"
                  name="website"
                  placeholder="Enter website"
                  value={profile.website}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label>Business Address</label>
                <input
                  type="text"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field full-field">
                <label>Business Description</label>
                <textarea
                  name="description"
                  rows="4"
                  value={profile.description}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="profile-actions">

              <button
                type="submit"
                className="profile-save"
                disabled={loading}
              >
                {loading ? "Saving..." : "💾 Save Changes"}
              </button>

              <button
                type="button"
                className="profile-reset"
                onClick={resetProfile}
                disabled={loading}
              >
                Reset
              </button>

            </div>

            {saved && (
              <p className="profile-success">
                ✓ Profile saved successfully!
              </p>
            )}

          </form>
        </div>

      </div>
    </div>
  );
}

export default Profile;

