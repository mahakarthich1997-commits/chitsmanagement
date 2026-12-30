
import React, { useState } from "react";
import "./ExtraModules.css";

function Notifications() {
  // GET NOTIFICATIONS FROM LOCAL STORAGE
  const [notifications, setNotifications] = useState(() => {
    try {
      const savedData = localStorage.getItem("notifications");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  // SAVE NOTIFICATIONS
  const saveNotifications = (data) => {
    localStorage.setItem("notifications", JSON.stringify(data));
    setNotifications(data);
  };

  // MARK NOTIFICATION AS READ
  const markRead = (id) => {
    try {
      const updatedNotifications = notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      );

      saveNotifications(updatedNotifications);
    } catch (error) {
      console.error("Error updating notification:", error);
      alert("Unable to update notification");
    }
  };

  // DELETE NOTIFICATION
  const deleteNotification = (id) => {
    if (window.confirm("Delete this notification?")) {
      try {
        const updatedNotifications = notifications.filter(
          (item) => item.id !== id
        );

        saveNotifications(updatedNotifications);
      } catch (error) {
        console.error("Error deleting notification:", error);
        alert("Unable to delete notification");
      }
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <div className="extra-page">
      <h2>Notifications</h2>
      <p>You have {unreadCount} unread notifications.</p>

      <div className="notification-list">

        {notifications.length > 0 ? (
          notifications.map((item) => (
            <div
              className={`notification-card ${
                item.read ? "read" : "unread"
              }`}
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
          ))
        ) : (
          <p>No notifications available.</p>
        )}

      </div>
    </div>
  );
}

export default Notifications;
