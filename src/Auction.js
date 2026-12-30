

import React, { useState } from "react";
import "./ExtraModules.css";

function Auction() {
  const [auctions, setAuctions] = useState(() => {
    try {
      const savedData = localStorage.getItem("auctions");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  const [form, setForm] = useState({
    group: "",
    date: "",
    winner: "",
    bid: ""
  });

  // SAVE AUCTIONS
  const saveAuctions = (data) => {
    localStorage.setItem("auctions", JSON.stringify(data));
    setAuctions(data);
  };

  // ADD AUCTION
  const addAuction = (e) => {
    e.preventDefault();

    if (!form.group || !form.date || !form.winner || !form.bid) {
      alert("Please fill all fields");
      return;
    }

    try {
      const newAuction = {
        id: Date.now(),
        ...form,
        bid: Number(form.bid),
        status: "Completed"
      };

      const updatedAuctions = [...auctions, newAuction];

      saveAuctions(updatedAuctions);

      setForm({
        group: "",
        date: "",
        winner: "",
        bid: ""
      });

      alert("Auction added successfully!");

    } catch (error) {
      console.error("Error adding auction:", error);
      alert("Unable to add auction");
    }
  };

  // DELETE AUCTION
  const deleteAuction = (id) => {
    if (window.confirm("Delete this auction?")) {
      try {
        const updatedAuctions = auctions.filter(
          (item) => item.id !== id
        );

        saveAuctions(updatedAuctions);

        alert("Auction deleted successfully!");

      } catch (error) {
        console.error("Error deleting auction:", error);
        alert("Unable to delete auction");
      }
    }
  };

  return (
    <div className="extra-page">
      <h2>Auction Management</h2>
      <p>Manage monthly chit auctions and winners.</p>

      <form className="extra-form" onSubmit={addAuction}>
        <input
          placeholder="Chit Group Name"
          value={form.group}
          onChange={(e) =>
            setForm({ ...form, group: e.target.value })
          }
          required
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          required
        />

        <input
          placeholder="Winner Name"
          value={form.winner}
          onChange={(e) =>
            setForm({ ...form, winner: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Bid Amount"
          value={form.bid}
          onChange={(e) =>
            setForm({ ...form, bid: e.target.value })
          }
          required
        />

        <button type="submit">Add Auction</button>
      </form>

      <div className="extra-table">
        <h3>Auction History</h3>

        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>Date</th>
              <th>Winner</th>
              <th>Bid Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {auctions.length > 0 ? (
              auctions.map((item) => (
                <tr key={item.id}>
                  <td>{item.group}</td>
                  <td>{item.date}</td>
                  <td>{item.winner}</td>
                  <td>
                    ₹{Number(item.bid).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <span className="status-success">
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteAuction(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No auctions found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Auction;

