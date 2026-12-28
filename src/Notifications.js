import React, { useState } from "react";
import "./ExtraModules.css";

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Payment Received",
      message: "Arun Kumar paid ₹5,000.",
      date: "2026-12-27",
      read: false
    },
    {
      id: 2,
      title: "Payment Due",
      message: "Karthick's payment is pending.",
      date: "2026-12-27",
      read: false
    },
    {
      id: 3,
      title: "New Customer",
      message: "A new customer joined Gold Chit.",
      date: "2026-12-26",
      read: true
    }
  ]);

  const markRead = (id) => {
    setNotifications(
      notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter((item) => item.id !== id)
    );
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <div className="extra-page">
      <h2>Notifications</h2>
      <p>You have {unreadCount} unread notifications.</p>

      <div className="notification-list">
        {notifications.map((item) => (
          <div
            className={`notification-card ${item.read ? "read" : "unread"}`}
            key={item.id}
          >
            <div>
              <h3>{item.title}</h3>
              <p>{item.message}</p>
              <small>{item.date}</small>
            </div>

            <div className="notification-actions">
              {!item.read && (
                <button onClick={() => markRead(item.id)}>
                  Mark Read
                </button>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteNotification(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <p>No notifications available.</p>
        )}
      </div>
    </div>
  );
}

export default Notifications;