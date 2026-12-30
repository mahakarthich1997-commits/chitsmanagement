

import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [enquiries] = useState(() => {
    try {
      const savedData = localStorage.getItem("enquiries");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  // Calculate statistics
  const pending = enquiries.filter(
    (item) => item.status === "Pending"
  ).length;

  const contacted = enquiries.filter(
    (item) => item.status === "Contacted"
  ).length;

  const completed = enquiries.filter(
    (item) => item.status === "Completed"
  ).length;

  const customers = new Set(
    enquiries.map((item) => item.phone)
  ).size;

  const recentEnquiries = [...enquiries]
    .reverse()
    .slice(0, 5);

  return (
    <div className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to Karur Kauveri Chits Management</p>
        </div>

        <span className="dashboard-date">
          📊 Overview
        </span>
      </div>

      {/* STATISTICS */}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <div className="card-icon">👥</div>
          <h3>Total Customers</h3>
          <h2>{customers}</h2>
          <p>Unique phone numbers</p>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">📩</div>
          <h3>Total Enquiries</h3>
          <h2>{enquiries.length}</h2>
          <p>All enquiries received</p>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">⏳</div>
          <h3>Pending Enquiries</h3>
          <h2>{pending}</h2>
          <p>Waiting for response</p>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">📞</div>
          <h3>Contacted</h3>
          <h2>{contacted}</h2>
          <p>Customers contacted</p>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">✅</div>
          <h3>Completed</h3>
          <h2>{completed}</h2>
          <p>Completed enquiries</p>
        </div>

      </div>

      {/* RECENT ENQUIRIES */}

      <div className="recent-enquiries">

        <div className="recent-heading">
          <h2>Recent Enquiries</h2>
          <span>Latest 5 enquiries</span>
        </div>

        <div className="dashboard-table-wrapper">

          <table className="dashboard-table">

            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Phone</th>
                <th>Chit Plan</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentEnquiries.length > 0 ? (
                recentEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.plan}</td>
                    <td>{item.date}</td>
                    <td>
                      <span
                        className={`dashboard-status ${item.status?.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-enquiries">
                    No enquiries available
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;

