import React, { useState } from "react";
import "./BookingForm.css";


const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    date: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Booking submitted!\n
    Name: ${formData.name}\n
    Email: ${formData.email}\n
    Destination: ${formData.destination}\n
    Date: ${formData.date}`);
  };

  return (
    <div className="booking-container">
      <h2>Book now</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Destination
          <input
            type="text"
            name="destination"
            placeholder="Destination"
            value={formData.destination}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="book-btn">Book Now</button>
      </form>
    </div>
  );
};

export default BookingForm;
