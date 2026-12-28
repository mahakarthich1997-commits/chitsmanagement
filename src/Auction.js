import React, { useState } from "react";
import "./ExtraModules.css";

function Auction() {
  const [auctions, setAuctions] = useState([
    {
      id: 1,
      group: "Gold Chit",
      date: "2026-12-20",
      winner: "Arun Kumar",
      bid: 15000,
      status: "Completed"
    }
  ]);

  const [form, setForm] = useState({
    group: "",
    date: "",
    winner: "",
    bid: ""
  });

  const addAuction = (e) => {
    e.preventDefault();

    if (!form.group || !form.date || !form.winner || !form.bid) {
      alert("Please fill all fields");
      return;
    }

    setAuctions([
      ...auctions,
      {
        ...form,
        id: Date.now(),
        bid: Number(form.bid),
        status: "Completed"
      }
    ]);

    setForm({ group: "", date: "", winner: "", bid: "" });
  };

  const deleteAuction = (id) => {
    setAuctions(auctions.filter((item) => item.id !== id));
  };

  return (
    <div className="extra-page">
      <h2>Auction Management</h2>
      <p>Manage monthly chit auctions and winners.</p>

      <form className="extra-form" onSubmit={addAuction}>
        <input
          placeholder="Chit Group Name"
          value={form.group}
          onChange={(e) => setForm({ ...form, group: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          placeholder="Winner Name"
          value={form.winner}
          onChange={(e) => setForm({ ...form, winner: e.target.value })}
        />

        <input
          type="number"
          placeholder="Bid Amount"
          value={form.bid}
          onChange={(e) => setForm({ ...form, bid: e.target.value })}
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
            {auctions.map((item) => (
              <tr key={item.id}>
                <td>{item.group}</td>
                <td>{item.date}</td>
                <td>{item.winner}</td>
                <td>₹{item.bid.toLocaleString("en-IN")}</td>
                <td><span className="status-success">{item.status}</span></td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteAuction(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Auction;