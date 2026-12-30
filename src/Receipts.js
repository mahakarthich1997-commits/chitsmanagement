
import React, { useState } from "react";
import "./ExtraModules.css";

function Receipts() {
  const [receipt, setReceipt] = useState({
    customer: "",
    amount: "",
    date: "",
    method: "Cash",
    receiptNo: ""
  });

  // GET RECEIPTS FROM LOCAL STORAGE
  const [receipts, setReceipts] = useState(() => {
    try {
      const savedData = localStorage.getItem("receipts");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  // SAVE RECEIPTS
  const saveReceipts = (data) => {
    localStorage.setItem("receipts", JSON.stringify(data));
    setReceipts(data);
  };

  // GENERATE RECEIPT
  const generateReceipt = (e) => {
    e.preventDefault();

    if (!receipt.customer || !receipt.amount || !receipt.date) {
      alert("Please fill all fields");
      return;
    }

    try {
      const newReceipt = {
        ...receipt,
        id: Date.now(),
        receiptNo: "REC" + Date.now().toString().slice(-6),
        amount: Number(receipt.amount)
      };

      const updatedReceipts = [...receipts, newReceipt];

      saveReceipts(updatedReceipts);

      setReceipt({
        customer: "",
        amount: "",
        date: "",
        method: "Cash",
        receiptNo: ""
      });

      alert("Receipt generated successfully!");

    } catch (error) {
      console.error("Error generating receipt:", error);
      alert("Unable to generate receipt");
    }
  };

  // PRINT RECEIPT
  const printReceipt = (item) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print receipt");
      return;
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>Payment Receipt</title>
          <style>
            body {
              font-family: Arial;
              padding: 30px;
            }

            .receipt {
              border: 2px solid #333;
              padding: 25px;
              max-width: 450px;
              margin: auto;
            }

            h2 {
              text-align: center;
            }

            p {
              margin: 18px 0;
            }
          </style>
        </head>

        <body>
          <div class="receipt">
            <h2>Chit Fund Payment Receipt</h2>
            <hr/>

            <p>Receipt No: ${item.receiptNo}</p>
            <p>Customer: ${item.customer}</p>
            <p>Amount: ₹${Number(item.amount).toLocaleString("en-IN")}</p>
            <p>Date: ${item.date}</p>
            <p>Payment Method: ${item.method}</p>

            <hr/>
            <h3>Payment Received Successfully</h3>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <div className="extra-page">
      <h2>Receipt Generator</h2>
      <p>Generate and print customer payment receipts.</p>

      <form className="extra-form" onSubmit={generateReceipt}>
        <input
          placeholder="Customer Name"
          value={receipt.customer}
          onChange={(e) =>
            setReceipt({ ...receipt, customer: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={receipt.amount}
          onChange={(e) =>
            setReceipt({ ...receipt, amount: e.target.value })
          }
          min="1"
          required
        />

        <input
          type="date"
          value={receipt.date}
          onChange={(e) =>
            setReceipt({ ...receipt, date: e.target.value })
          }
          required
        />

        <select
          value={receipt.method}
          onChange={(e) =>
            setReceipt({ ...receipt, method: e.target.value })
          }
        >
          <option>Cash</option>
          <option>UPI</option>
          <option>Bank Transfer</option>
          <option>Cheque</option>
        </select>

        <button type="submit">Generate Receipt</button>
      </form>

      <div className="extra-table">
        <h3>Generated Receipts</h3>

        <table>
          <thead>
            <tr>
              <th>Receipt No</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Method</th>
              <th>Print</th>
            </tr>
          </thead>

          <tbody>
            {receipts.length > 0 ? (
              receipts.map((item) => (
                <tr key={item.id}>
                  <td>{item.receiptNo}</td>
                  <td>{item.customer}</td>
                  <td>
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>
                  <td>{item.date}</td>
                  <td>{item.method}</td>
                  <td>
                    <button onClick={() => printReceipt(item)}>
                      Print
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No receipts found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Receipts;
