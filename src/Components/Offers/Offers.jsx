import React from "react";
import "./Offers.css";

const Offers = () => {
  return (
    <section className="discount-section">
      <h1 className="discount-title">Exclusive Discounts & Deals</h1>
      <p className="discount-subtitle">
        Grab the best offers for your next tropical adventure!
      </p>

      <div className="discount-grid">
        <div className="discount-card">
          <h2>Early Bird Discounts</h2>
          <p>Offer a flat reduction (e.g., ₹5,000–₹10,000 or 10–20%) for students who register for upcoming intakes (e.g., September or January) by a specific deadline.</p>
          <button className="discount-btn">Book Now</button>
        </div>

        <div className="discount-card">
          <h2>Referral Programs</h2>
          <p> Reward existing students or alumni who refer a friend. Typical rewards include cash incentives ranging from ₹3,000 to ₹10,000 once the referred student successfully registers or has their visa approved.</p>
          <button className="discount-btn">Book Now</button>
        </div>

        <div className="discount-card">
          <h2>🎓  Merit-Based Waivers</h2>
          <p>Waive your consultancy service fees for high-achieving students (e.g., those with a GPA above 3.5 or top-tier test scores) to boost your consultancy's success portfolio.</p>
          <button className="discount-btn">Book Now</button>
        </div>
      </div>
    </section>
  );
};

export default Offers;
