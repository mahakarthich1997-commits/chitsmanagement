
import React, { useState } from "react";
import "./ChitsGroups.css";

function ChitsGroups() {

  // Load groups from localStorage
  const [groups, setGroups] = useState(() => {
    try {
      const savedData = localStorage.getItem("chitGroups");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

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

  // Save groups in localStorage
  const saveGroups = (data) => {
    localStorage.setItem("chitGroups", JSON.stringify(data));
    setGroups(data);
  };

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset Form
  const resetForm = () => {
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

  // Add / Update Group
  const handleSubmit = (e) => {
    e.preventDefault();

    const groupData = {
      ...formData,
      amount: Number(formData.amount),
      members: Number(formData.members),
      duration: Number(formData.duration)
    };

    if (editId !== null) {

      const updatedData = groups.map(group =>
        group.id === editId
          ? { ...group, ...groupData }
          : group
      );

      saveGroups(updatedData);

      alert("Chit group updated successfully!");

    } else {

      const newGroup = {
        id: Date.now(),
        ...groupData
      };

      const updatedData = [...groups, newGroup];

      saveGroups(updatedData);

      alert("Chit group added successfully!");
    }

    resetForm();
  };

  // Edit Group
  const handleEdit = (group) => {

    setFormData({
      name: group.name,
      amount: String(group.amount),
      members: String(group.members),
      duration: String(group.duration),
      date: group.date
    });

    setEditId(group.id);
    setShowForm(true);
  };

  // Delete Group
  const handleDelete = (id) => {

    if (window.confirm("Delete this chit group?")) {

      const updatedData = groups.filter(
        group => group.id !== id
      );

      saveGroups(updatedData);

      alert("Chit group deleted successfully!");
    }
  };

  // Search Groups
  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  );

  // Summary Calculations
  const totalMembers = groups.reduce(
    (total, group) => total + Number(group.members),
    0
  );

  const totalMonthlyValue = groups.reduce(
    (total, group) =>
      total + Number(group.amount) * Number(group.members),
    0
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
          <h2>{totalMembers}</h2>
        </div>

        <div>
          <h3>Total Monthly Value</h3>
          <h2>
            ₹{totalMonthlyValue.toLocaleString("en-IN")}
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

        <form
          className="group-form"
          onSubmit={handleSubmit}
        >

          <h2>
            {editId !== null ? "Edit Group" : "Add New Group"}
          </h2>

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
              {editId !== null ? "Update Group" : "Save Group"}
            </button>

            <button
              type="button"
              onClick={resetForm}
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

                <td>
                  ₹{Number(group.amount).toLocaleString("en-IN")}
                </td>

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