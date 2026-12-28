
import React, { useState } from "react";
import "./ChitsGroups.css";

function ChitsGroups() {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: "Gold Chit",
      amount: 5000,
      members: 20,
      duration: 20,
      date: "2026-01-01"
    },
    {
      id: 2,
      name: "Silver Chit",
      amount: 3000,
      members: 15,
      duration: 15,
      date: "2026-02-01"
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    members: "",
    duration: "",
    date: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setGroups(
        groups.map((group) =>
          group.id === editId
            ? { ...formData, id: editId }
            : group
        )
      );
    } else {
      setGroups([
        ...groups,
        {
          ...formData,
          id: Date.now()
        }
      ]);
    }

    setFormData({
      name: "",
      amount: "",
      members: "",
      duration: "",
      date: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (group) => {
    setFormData({
      name: group.name,
      amount: group.amount,
      members: group.members,
      duration: group.duration,
      date: group.date
    });

    setEditId(group.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this chit group?")) {
      setGroups(groups.filter((group) => group.id !== id));
    }
  };

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="chit-groups">

      <div className="chit-header">
        <div>
          <h1>Chit Group Management</h1>
          <p>Manage all your chit schemes</p>
        </div>

        <button onClick={() => {
          setEditId(null);
          setFormData({
            name: "",
            amount: "",
            members: "",
            duration: "",
            date: ""
          });
          setShowForm(true);
        }}>
          + Add New Group
        </button>
      </div>

      <div className="group-summary">
        <div>
          <h3>Total Groups</h3>
          <h2>{groups.length}</h2>
        </div>

        <div>
          <h3>Total Members</h3>
          <h2>
            {groups.reduce(
              (total, group) => total + Number(group.members), 0
            )}
          </h2>
        </div>

        <div>
          <h3>Total Monthly Value</h3>
          <h2>
            ₹{groups.reduce(
              (total, group) =>
                total + Number(group.amount) * Number(group.members),
              0
            ).toLocaleString("en-IN")}
          </h2>
        </div>
      </div>

      <input
        className="group-search"
        type="text"
        placeholder="Search chit group..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {showForm && (
        <form className="group-form" onSubmit={handleSubmit}>

          <h2>{editId ? "Edit Group" : "Add New Group"}</h2>

          <div className="group-form-grid">

            <input
              type="text"
              name="name"
              placeholder="Group Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Monthly Amount"
              value={formData.amount}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="number"
              name="members"
              placeholder="Total Members"
              value={formData.members}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="number"
              name="duration"
              placeholder="Duration (Months)"
              value={formData.duration}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

          </div>

          <div className="group-form-buttons">
            <button type="submit">
              {editId ? "Update Group" : "Save Group"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditId(null);
              }}
            >
              Cancel
            </button>
          </div>

        </form>
      )}

      <div className="group-table">
        <h2>All Chit Groups</h2>

        <table>
          <thead>
            <tr>
              <th>Group Name</th>
              <th>Monthly Amount</th>
              <th>Members</th>
              <th>Duration</th>
              <th>Start Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredGroups.map((group) => (
              <tr key={group.id}>
                <td>{group.name}</td>
                <td>₹{Number(group.amount).toLocaleString("en-IN")}</td>
                <td>{group.members}</td>
                <td>{group.duration} Months</td>
                <td>{group.date}</td>
                <td>
                  <button
                    className="group-edit"
                    onClick={() => handleEdit(group)}
                  >
                    Edit
                  </button>

                  <button
                    className="group-delete"
                    onClick={() => handleDelete(group.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredGroups.length === 0 && (
              <tr>
                <td colSpan="6">No chit groups found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default ChitsGroups;
