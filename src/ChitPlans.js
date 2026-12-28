
import React, { useState } from "react";
import "./ChitPlans.css";
import image2Lakh from "./images/2lkh.jpg";
import image5Lakh from "./images/5lkh.jpg";
import image10Lakh from "./images/1lkh.jpg";

function ChitPlans() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 1,
      amount: "₹2,00,000",
      months: "20 Months",
      members: "20 Members",
      installment: "₹10,000",
      image: image2Lakh,
      title: "Smart Savings Plan"
    },
    {
      id: 2,
      amount: "₹5,00,000",
      months: "20 Months",
      members: "20 Members",
      installment: "₹25,000",
      image: image5Lakh,
      title: "Premium Savings Plan"
    },
    {
      id: 3,
      amount: "₹10,00,000",
      months: "20 Months",
      members: "20 Members",
      installment: "₹50,000",
      image: image10Lakh,
      title: "Gold Savings Plan"
    }
  ];

  return (
    <section className="chit-plans-section">

      <div className="chit-plans-heading">
        <span>OUR SAVINGS OPTIONS</span>
        <h1>Explore Our <strong>Chit Plans</strong></h1>
        <p>
          Choose the right savings plan for your financial goals.
          Save regularly and grow confidently with Kaveri Chits.
        </p>
      </div>

      <div className="chit-plans-grid">

        {plans.map((plan) => (
          <div className="chit-plan-card" key={plan.id}>

            <div className="chit-plan-image">
              <img src={plan.image} alt={plan.title} />
              <span className="chit-plan-tag">
                {plan.months}
              </span>
            </div>

            <div className="chit-plan-content">

              <h2>{plan.title}</h2>

              <h1>{plan.amount}</h1>

              <div className="chit-plan-info">
                <p>
                  <span>Monthly Installment</span>
                  <strong>{plan.installment}</strong>
                </p>

                <p>
                  <span>Duration</span>
                  <strong>{plan.months}</strong>
                </p>

                <p>
                  <span>Members</span>
                  <strong>{plan.members}</strong>
                </p>
              </div>

              <button
                onClick={() => setSelectedPlan(plan)}
              >
                View Details →
              </button>

            </div>
          </div>
        ))}

      </div>

      {selectedPlan && (
        <div className="chit-modal">
          <div className="chit-modal-content">

            <button
              className="chit-close"
              onClick={() => setSelectedPlan(null)}
            >
              ×
            </button>

            <h2>{selectedPlan.title}</h2>

            <img
              src={selectedPlan.image}
              alt={selectedPlan.title}
            />

            <h3>{selectedPlan.amount}</h3>
            <p>Duration: {selectedPlan.months}</p>
            <p>Members: {selectedPlan.members}</p>
            <p>Monthly Installment: {selectedPlan.installment}</p>

            <button onClick={() => setSelectedPlan(null)}>
              Close
            </button>

          </div>
        </div>
      )}

    </section>
  );
}

export default ChitPlans;
