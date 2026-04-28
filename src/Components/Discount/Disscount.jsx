import React from "react";
import {Link} from 'react-router-dom'
import "./Discount.css";

const Discount = () => {
  return (
    <div className="whole-container">
      <div className="offer-container">
      <div className="offer-text">
        <h2>Get 20% off for student</h2>
        <h3>Student discounts available.</h3>
        <p>Get ready for some fun in the sun!</p>

        <ul>
          <li>Lorem ipsum dolor sit amet</li>
          <li>Massa quis natoque sit quam</li>
          <li>Eros non pellentesque elit</li>
          <li>Tortor id euismod habitant</li>
          <li>Sed suspendisse id in ultrices</li>
        </ul>

        <Link to = "/offers"><button className="explore-btn">Explore More</button></Link>
      </div>

      
      <div className="offer-image">
        <img
          src="https://png.pngtree.com/png-clipart/20250206/original/pngtree-a-black-female-graduate-holding-her-diploma-and-wearing-blue-graduation-png-image_20331295.png"
          alt="Student holding book"
        />
      </div>
      </div>
    </div>
  );
};

export default Discount;
