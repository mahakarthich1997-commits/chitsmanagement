
import React, { useState } from "react";
import "./Customers.css";

function Customers() {

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Karthick",
      phone: "9626175311",
      email: "karthick@gmail.com",
      plan: "₹1,00,000",
      status: "Active"
    },
    {
      id: 2,
      name: "Arun Kumar",
      phone: "9876543210",
      email: "arun@gmail.com",
      plan: "₹2,00,000",
      status: "Active"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    plan: "",
    status: "Active"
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
      setCustomers(customers.map((customer) =>
        customer.id === editId
          ? { ...formData, id: editId }
          : customer
      ));
    } else {
      setCustomers([
        ...customers,
        {
          ...formData,
          id: Date.now()
        }
      ]);
    }

    setFormData({
      name: "",
      phone: "",
      email: "",
      plan: "",
      status: "Active"
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (customer) => {
    setFormData(customer);
    setEditId(customer.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setCustomers(customers.filter((customer) =>
        customer.id !== id
      ));
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  );

  return (
    <div className="customers-page">

      <div className="customers-header">
        <div>
          <h1>Customers Management</h1>
          <p>Manage all your chit fund customers</p>
        </div>

        <button
          className="add-customer-btn"
          onClick={() => {
            setFormData({
              name: "",
              phone: "",
              email: "",
              plan: "",
              status: "Active"
            });
            setEditId(null);
            setShowForm(true);
          }}
        >
          + Add Customer
        </button>
      </div>

      <div className="customer-stats">

        <div className="customer-card">
          <span>👥</span>
          <h2>{customers.length}</h2>
          <p>Total Customers</p>
        </div>

        <div className="customer-card">
          <span>🟢</span>
          <h2>
            {customers.filter(c => c.status === "Active").length}
          </h2>
          <p>Active Customers</p>
        </div>

        <div className="customer-card">
          <span>🔴</span>
          <h2>
            {customers.filter(c => c.status === "Inactive").length}
          </h2>
          <p>Inactive Customers</p>
        </div>

      </div>

      <div className="customer-table-box">

        <div className="customer-table-header">
          <h2>Customer List</h2>

          <input
            type="text"
            placeholder="Search name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="customer-table-scroll">
          <table className="customer-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Chit Plan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer, index) => (
                <tr key={customer.id}>

                  <td>{index + 1}</td>

                  <td>{customer.name}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.email}</td>

                  <td>{customer.plan}</td>

                  <td>
                    <span className={
                      customer.status === "Active"
                        ? "status-active"
                        : "status-inactive"
                    }>
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(customer)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(customer.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="7">No customers found</td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

      </div>

      {showForm && (
        <div className="customer-modal">

          <form
            className="customer-form"
            onSubmit={handleSubmit}
          >

            <h2>
              {editId ? "Edit Customer" : "Add New Customer"}
            </h2>

            <input
              name="name"
              placeholder="Customer Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <select
              name="plan"
              value={formData.plan}
              onChange={handleChange}
              required
            >
              <option value="">Select Chit Plan</option>
              <option value="₹50,000">₹50,000</option>
              <option value="₹1,00,000">₹1,00,000</option>
              <option value="₹2,00,000">₹2,00,000</option>
              <option value="₹5,00,000">₹5,00,000</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="customer-form-buttons">

              <button type="submit">
                {editId ? "Update Customer" : "Save Customer"}
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}

    </div>
  );
}

export default Customers;
