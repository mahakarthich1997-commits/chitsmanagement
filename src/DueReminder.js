

import React, { useState } from "react";
import "./ExtraModules.css";

function DueReminder() {
  const [reminders, setReminders] = useState(() => {
    try {
      const savedData = localStorage.getItem("dueReminders");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  const [form, setForm] = useState({
    customer: "",
    amount: "",
    dueDate: ""
  });

  // Save reminders in localStorage
  const saveReminders = (data) => {
    localStorage.setItem("dueReminders", JSON.stringify(data));
    setReminders(data);
  };

  // ADD REMINDER
  const addReminder = (e) => {
    e.preventDefault();

    if (!form.customer || !form.amount || !form.dueDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      const newReminder = {
        id: Date.now(),
        ...form,
        amount: Number(form.amount),
        status: "Pending"
      };

      const updatedReminders = [...reminders, newReminder];

      saveReminders(updatedReminders);

      setForm({
        customer: "",
        amount: "",
        dueDate: ""
      });

      alert("Reminder added successfully!");

    } catch (error) {
      console.error("Error adding reminder:", error);
      alert("Unable to add reminder");
    }
  };

  // MARK AS PAID
  const markPaid = (id) => {
    try {
      const updatedReminders = reminders.map((item) =>
        item.id === id
          ? { ...item, status: "Paid" }
          : item
      );

      saveReminders(updatedReminders);

    } catch (error) {
      console.error("Error updating reminder:", error);
      alert("Unable to update payment status");
    }
  };

  // DELETE REMINDER
  const deleteReminder = (id) => {
    if (window.confirm("Delete this reminder?")) {
      try {
        const updatedReminders = reminders.filter(
          (item) => item.id !== id
        );

        saveReminders(updatedReminders);

      } catch (error) {
        console.error("Error deleting reminder:", error);
        alert("Unable to delete reminder");
      }
    }
  };

  // CALCULATE REMINDER STATUS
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
          onChange={(e) =>
            setForm({ ...form, customer: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Due Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
          min="1"
          required
        />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) =>
            setForm({ ...form, dueDate: e.target.value })
          }
          required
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
            {reminders.length > 0 ? (
              reminders.map((item) => {
                const status = getStatus(item);

                return (
                  <tr key={item.id}>
                    <td>{item.customer}</td>

                    <td>
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </td>

                    <td>{item.dueDate}</td>

                    <td>
                      <span
                        className={
                          status === "Paid"
                            ? "status-success"
                            : status === "Overdue"
                            ? "status-danger"
                            : "status-pending"
                        }
                      >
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
              })
            ) : (
              <tr>
                <td colSpan="5">No reminders available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DueReminder;

