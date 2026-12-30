
import React, { useState } from "react";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    plan: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // LOCAL STORAGE - Submit enquiry
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Enter a valid 10 digit phone number");
      return;
    }

    setLoading(true);

    const newEnquiry = {
      id: Date.now(),
      ...formData,
      status: "Pending",
      date: new Date().toLocaleDateString("en-GB")
    };

    try {
      const savedEnquiries = JSON.parse(
        localStorage.getItem("enquiries") || "[]"
      );

      const updatedEnquiries = [
        ...savedEnquiries,
        newEnquiry
      ];

      localStorage.setItem(
        "enquiries",
        JSON.stringify(updatedEnquiries)
      );

      alert("Your enquiry submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        plan: "",
        message: ""
      });

    } catch (error) {
      console.error("Enquiry submission error:", error);
      alert("Unable to submit enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="enquiry-section" id="enquiry">

      <div className="enquiry-heading">
        <span>GET IN TOUCH</span>
        <h2>Submit Your Enquiry</h2>
        <p>Interested in our chit plans? Contact us today.</p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter 10 digit number"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            required
          />
        </div>

        <div className="form-group">
          <label>Select Chit Plan</label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            required
          >
            <option value="">Choose a plan</option>
            <option value="₹50,000">₹50,000</option>
            <option value="₹1,00,000">₹1,00,000</option>
            <option value="₹5,00,000">₹5,00,000</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
          ></textarea>
        </div>

        <button
          type="submit"
          className="enquiry-submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Enquiry →"}
        </button>

      </form>
    </section>
  );
}

export default Enquiry;

