
import React, { useState } from "react";
import "./Reports.css";

function Reports() {
  const [reportMonth, setReportMonth] = useState("All");

  const payments = [
    { id: 1, name: "Karthick", amount: 5000, month: "January", status: "Paid" },
    { id: 2, name: "Arun Kumar", amount: 3000, month: "January", status: "Pending" },
    { id: 3, name: "Ramesh", amount: 5000, month: "February", status: "Paid" },
    { id: 4, name: "Priya", amount: 4000, month: "February", status: "Paid" },
    { id: 5, name: "Suresh", amount: 2000, month: "March", status: "Pending" },
    { id: 6, name: "Divya", amount: 6000, month: "March", status: "Paid" }
  ];

  const filteredPayments =
    reportMonth === "All"
      ? payments
      : payments.filter((item) => item.month === reportMonth);

  const totalCollection = filteredPayments
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.amount, 0);

  const pendingAmount = filteredPayments
    .filter((item) => item.status === "Pending")
    .reduce((total, item) => total + item.amount, 0);

  const paidCount = filteredPayments.filter(
    (item) => item.status === "Paid"
  ).length;

  const pendingCount = filteredPayments.filter(
    (item) => item.status === "Pending"
  ).length;

  const monthlyData = ["January", "February", "March"].map((month) => {
    const total = payments
      .filter((item) => item.month === month && item.status === "Paid")
      .reduce((sum, item) => sum + item.amount, 0);

    return { month, total };
  });

  return (
    <div className="reports-page">

      <div className="reports-header">
        <div>
          <h1>Reports Management</h1>
          <p>Chit fund collection and payment reports</p>
        </div>

        <select
          value={reportMonth}
          onChange={(e) => setReportMonth(e.target.value)}
        >
          <option value="All">All Months</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
        </select>
      </div>

      <div className="report-cards">

        <div className="report-card">
          <h3>Total Collection</h3>
          <h2>₹{totalCollection.toLocaleString("en-IN")}</h2>
          <p>Successfully collected</p>
        </div>

        <div className="report-card">
          <h3>Pending Amount</h3>
          <h2>₹{pendingAmount.toLocaleString("en-IN")}</h2>
          <p>Amount not collected</p>
        </div>

        <div className="report-card">
          <h3>Paid Payments</h3>
          <h2>{paidCount}</h2>
          <p>Successful payments</p>
        </div>

        <div className="report-card">
          <h3>Pending Payments</h3>
          <h2>{pendingCount}</h2>
          <p>Waiting for payment</p>
        </div>

      </div>

      <div className="report-chart">
        <h2>Monthly Collection Chart</h2>

        <div className="chart-bars">
          {monthlyData.map((item) => (
            <div className="chart-column" key={item.month}>
              <div className="bar-value">
                ₹{item.total.toLocaleString("en-IN")}
              </div>

              <div
                className="bar"
                style={{
                  height: `${Math.max(
                    (item.total / 15000) * 180,
                    5
                  )}px`
                }}
              ></div>

              <p>{item.month}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="report-table">
        <h2>Payment Report</h2>

        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.month}</td>
                <td>₹{item.amount.toLocaleString("en-IN")}</td>
                <td>
                  <span className={item.status === "Paid" ? "paid" : "pending"}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Reports;
