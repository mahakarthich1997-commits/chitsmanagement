
import React, { useState } from "react";

function Enquiries() {

  // Load enquiries from localStorage
  const [enquiries, setEnquiries] = useState(() => {
    try {
      const savedData = localStorage.getItem("enquiries");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  // Save enquiries in localStorage
  const saveEnquiries = (data) => {
    localStorage.setItem("enquiries", JSON.stringify(data));
    setEnquiries(data);
  };

  // Update enquiry status
  const updateStatus = (id, status) => {

    const updatedData = enquiries.map((item) =>
      item.id === id
        ? { ...item, status }
        : item
    );

    saveEnquiries(updatedData);
  };

  // Delete enquiry
  const deleteEnquiry = (id) => {

    if (window.confirm("Delete this enquiry?")) {

      const updatedData = enquiries.filter(
        (item) => item.id !== id
      );

      saveEnquiries(updatedData);

      alert("Enquiry deleted successfully!");
    }
  };

  // Search enquiries
  const filteredEnquiries = enquiries.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.phone.includes(search)
  );

  return (
    <section className="enquiries-page">

      <div className="enquiries-header">
        <div>
          <span>ADMIN MANAGEMENT</span>
          <h2>Customer Enquiries</h2>
          <p>Manage and track customer enquiries.</p>
        </div>

        <div className="enquiry-count">
          <h2>{enquiries.length}</h2>
          <p>Total Enquiries</p>
        </div>
      </div>

      <input
        className="enquiry-search"
        type="text"
        placeholder="Search customer name or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="enquiry-table-wrapper">

        <table className="enquiry-table">

          <thead>
            <tr>
              <th>Customer</th>
              <th>Phone</th>
              <th>Chit Plan</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredEnquiries.length > 0 ? (

              filteredEnquiries.map((item) => (

                <tr key={item.id}>

                  <td>
                    <strong>{item.name}</strong>
                    <small>{item.message}</small>
                  </td>

                  <td>{item.phone}</td>
                  <td>{item.plan}</td>
                  <td>{item.date}</td>

                  <td>
                    <select
                      className="status-select"
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(item.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="delete-enquiry"
                      onClick={() => deleteEnquiry(item.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6" className="no-enquiries">
                  No enquiries found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default Enquiries;
