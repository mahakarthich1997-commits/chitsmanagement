
import React, { useState } from "react";
import "./Payments.css";

function Payments() {

  // Load payments from localStorage
  const [payments, setPayments] = useState(() => {
    try {
      const savedData = localStorage.getItem("payments");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    date: "",
    method: "",
    status: "Paid"
  });

  // Save payments in localStorage
  const savePayments = (data) => {
    localStorage.setItem("payments", JSON.stringify(data));
    setPayments(data);
  };

  // Total Collection
  const totalCollection = payments
    .filter(p => p.status === "Paid")
    .reduce((total, p) => total + Number(p.amount), 0);

  // Pending Amount
  const pendingAmount = payments
    .filter(p => p.status === "Pending")
    .reduce((total, p) => total + Number(p.amount), 0);

  // Paid Count
  const paidCount = payments.filter(
    p => p.status === "Paid"
  ).length;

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
      date: "",
      method: "",
      status: "Paid"
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add / Update Payment
  const handleSubmit = (e) => {
    e.preventDefault();

    const paymentData = {
      ...formData,
      amount: Number(formData.amount)
    };

    if (editId !== null) {

      const updatedData = payments.map(p =>
        p.id === editId
          ? { ...p, ...paymentData }
          : p
      );

      savePayments(updatedData);

      alert("Payment updated successfully!");

    } else {

      const newPayment = {
        id: Date.now(),
        ...paymentData
      };

      const updatedData = [...payments, newPayment];

      savePayments(updatedData);

      alert("Payment added successfully!");
    }

    resetForm();
  };

  // Edit Payment
  const handleEdit = (payment) => {

    setFormData({
      name: payment.name,
      amount: String(payment.amount),
      date: payment.date,
      method: payment.method,
      status: payment.status
    });

    setEditId(payment.id);
    setShowForm(true);
  };

  // Delete Payment
  const handleDelete = (id) => {

    if (window.confirm("Delete this payment?")) {

      const updatedData = payments.filter(
        p => p.id !== id
      );

      savePayments(updatedData);

      if (selectedReceipt?.id === id) {
        setSelectedReceipt(null);
      }

      alert("Payment deleted successfully!");
    }
  };

  // Search Payments
  const filteredPayments = payments.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Open Add Form
  const openForm = () => {

    setFormData({
      name: "",
      amount: "",
      date: "",
      method: "",
      status: "Paid"
    });

    setEditId(null);
    setShowForm(true);
  };

  // PRINT RECEIPT
  const printReceipt = () => {

    if (!selectedReceipt) return;

    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    receiptWindow.document.write(`
      <html>
      <head>
        <title>Payment Receipt</title>

        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
          }

          .receipt {
            max-width: 500px;
            margin: auto;
            padding: 30px;
            border: 2px solid #ddd;
            border-radius: 10px;
          }

          h2 {
            text-align: center;
            color: #e85a18;
          }

          .line {
            border-top: 1px dashed #aaa;
            margin: 20px 0;
          }

          p {
            display: flex;
            justify-content: space-between;
            gap: 15px;
          }

          .amount {
            font-size: 22px;
            font-weight: bold;
            color: #15803d;
          }

          .footer {
            text-align: center;
            margin-top: 30px;
          }
        </style>
      </head>

      <body>

        <div class="receipt">

          <h2>CHIT FUND</h2>

          <h3 style="text-align:center">
            PAYMENT RECEIPT
          </h3>

          <div class="line"></div>

          <p>
            <b>Receipt ID:</b>
            <span>${selectedReceipt.id}</span>
          </p>

          <p>
            <b>Customer:</b>
            <span>${selectedReceipt.name}</span>
          </p>

          <p>
            <b>Payment Date:</b>
            <span>${selectedReceipt.date}</span>
          </p>

          <p>
            <b>Payment Method:</b>
            <span>${selectedReceipt.method}</span>
          </p>

          <p>
            <b>Status:</b>
            <span>${selectedReceipt.status}</span>
          </p>

          <div class="line"></div>

          <p class="amount">
            <span>Paid Amount</span>
            <span>
              ₹${Number(selectedReceipt.amount).toLocaleString("en-IN")}
            </span>
          </p>

          <div class="line"></div>

          <div class="footer">
            <p style="display:block">
              Thank you for your payment!
            </p>

            <p style="display:block">
              Authorized Signature
            </p>
          </div>

        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>

      </body>
      </html>
    `);

    receiptWindow.document.close();
  };

  return (
    <div className="payments-page">

      <div className="payments-header">

        <div>
          <h1>Payments Management</h1>
          <p>Manage customer payments and collections</p>
        </div>

        <button onClick={openForm}>
          + Add Payment
        </button>

      </div>

      <div className="payment-stats">

        <div className="payment-card">
          <span>💰</span>
          <h2>₹{totalCollection.toLocaleString("en-IN")}</h2>
          <p>Total Collection</p>
        </div>

        <div className="payment-card">
          <span>✅</span>
          <h2>{paidCount}</h2>
          <p>Paid Transactions</p>
        </div>

        <div className="payment-card">
          <span>⏳</span>
          <h2>₹{pendingAmount.toLocaleString("en-IN")}</h2>
          <p>Pending Amount</p>
        </div>

      </div>

      <div className="payment-table-box">

        <div className="payment-table-header">

          <h2>Payment History</h2>

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="payment-table-scroll">

          <table className="payment-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredPayments.map((payment, index) => (

                <tr key={payment.id}>

                  <td>{index + 1}</td>

                  <td>{payment.name}</td>

                  <td>
                    ₹{Number(payment.amount).toLocaleString("en-IN")}
                  </td>

                  <td>{payment.date}</td>

                  <td>{payment.method}</td>

                  <td>
                    <span className={
                      payment.status === "Paid"
                        ? "payment-paid"
                        : "payment-pending"
                    }>
                      {payment.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className="payment-edit"
                      onClick={() => handleEdit(payment)}
                    >
                      Edit
                    </button>

                    <button
                      className="payment-delete"
                      onClick={() => handleDelete(payment.id)}
                    >
                      Delete
                    </button>

                    {payment.status === "Paid" && (

                      <button
                        className="receipt-btn"
                        onClick={() => setSelectedReceipt(payment)}
                      >
                        Receipt
                      </button>

                    )}

                  </td>

                </tr>

              ))}

              {filteredPayments.length === 0 && (

                <tr>
                  <td colSpan="7">No payments found</td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ADD / EDIT PAYMENT FORM */}

      {showForm && (

        <div className="payment-modal">

          <form
            className="payment-form"
            onSubmit={handleSubmit}
          >

            <h2>
              {editId !== null ? "Edit Payment" : "Add New Payment"}
            </h2>

            <input
              type="text"
              name="name"
              placeholder="Customer Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Payment Amount"
              value={formData.amount}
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

            <select
              name="method"
              value={formData.method}
              onChange={handleChange}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cheque">Cheque</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>

            <div className="payment-form-buttons">

              <button type="submit">
                {editId !== null ? "Update Payment" : "Save Payment"}
              </button>

              <button
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      )}

      {/* RECEIPT PREVIEW */}

      {selectedReceipt && (

        <div className="payment-modal">

          <div className="receipt-preview">

            <h2>CHIT FUND</h2>

            <h3>Payment Receipt</h3>

            <hr />

            <p>
              <b>Receipt ID:</b> {selectedReceipt.id}
            </p>

            <p>
              <b>Customer:</b> {selectedReceipt.name}
            </p>

            <p>
              <b>Date:</b> {selectedReceipt.date}
            </p>

            <p>
              <b>Method:</b> {selectedReceipt.method}
            </p>

            <p>
              <b>Status:</b> {selectedReceipt.status}
            </p>

            <hr />

            <h2>
              Amount: ₹
              {Number(selectedReceipt.amount).toLocaleString("en-IN")}
            </h2>

            <p className="receipt-thanks">
              Thank you for your payment!
            </p>

            <div className="receipt-actions">

              <button onClick={printReceipt}>
                🖨 Print Receipt
              </button>

              <button onClick={() => setSelectedReceipt(null)}>
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Payments;