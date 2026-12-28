import React, { useState } from "react";
import "./ExtraModules.css";

function DueReminder() {
  const [reminders, setReminders] = useState([
    {
      id: 1,
      customer: "Arun Kumar",
      amount: 5000,
      dueDate: "2026-12-28",
      status: "Pending"
    },
    {
      id: 2,
      customer: "Karthick",
      amount: 3000,
      dueDate: "2026-12-20",
      status: "Pending"
    }
  ]);

  const [form, setForm] = useState({
    customer: "",
    amount: "",
    dueDate: ""
  });

  const addReminder = (e) => {
    e.preventDefault();

    if (!form.customer || !form.amount || !form.dueDate) {
      alert("Please fill all fields");
      return;
    }

    setReminders([
      ...reminders,
      {
        ...form,
        id: Date.now(),
        amount: Number(form.amount),
        status: "Pending"
      }
    ]);

    setForm({ customer: "", amount: "", dueDate: "" });
  };

  const markPaid = (id) => {
    setReminders(
      reminders.map((item) =>
        item.id === id ? { ...item, status: "Paid" } : item
      )
    );
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter((item) => item.id !== id));
  };

  const getStatus = (item) => {
    if (item.status === "Paid") return "Paid";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(item.dueDate + "T00:00:00");

    return due < today ? "Overdue" : "Pending";
  };

  return (
    <div className="extra-page">
      <h2>Due Reminder</h2>
      <p>Track customer monthly payment due dates.</p>

      <form className="extra-form" onSubmit={addReminder}>
        <input
          placeholder="Customer Name"
          value={form.customer}
          onChange={(e) => setForm({ ...form, customer: e.target.value })}
        />

        <input
          type="number"
          placeholder="Due Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <button type="submit">Add Reminder</button>
      </form>

      <div className="extra-table">
        <h3>Payment Due List</h3>

        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reminders.map((item) => {
              const status = getStatus(item);

              return (
                <tr key={item.id}>
                  <td>{item.customer}</td>
                  <td>₹{item.amount.toLocaleString("en-IN")}</td>
                  <td>{item.dueDate}</td>
                  <td>
                    <span className={
                      status === "Paid"
                        ? "status-success"
                        : status === "Overdue"
                        ? "status-danger"
                        : "status-pending"
                    }>
                      {status}
                    </span>
                  </td>
                  <td>
                    {status !== "Paid" && (
                      <button onClick={() => markPaid(item.id)}>
                        Mark Paid
                      </button>
                    )}

                    <button
                      className="delete-btn"
                      onClick={() => deleteReminder(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DueReminder;