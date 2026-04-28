import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-app">
      <div className="about-content">
        <h1 className="about-title">About the App</h1>
        <p className="about-description">
          "LIVE EDUCATION" is a premier international education consulting firm dedicated to guiding students toward achieving their academic and career aspirations abroad. We believe that international education is a life-altering decision, and our purpose is to simplify this complex journey, making it a smooth, transparent, and fulfilling experience.
        </p>

        <h2 className="about-subtitle">Our Story & Commitment</h2>
        <p className="about-motive">
          Founded on the principles of integrity, transparency, and student-first counseling, we have evolved into a trusted partner for thousands of students. We go beyond mere university placements; we offer comprehensive, end-to-end support—from personalized career counseling and course selection to visa guidance, financial aid advisory, and pre-departure briefings.
        </p>
        <div className="diff">
            <h2 className="about-subtitle">Why We Are Different</h2>
        <ul className="about-list">
          <li><span style={{fontWeight:"bold"}}>Certified Expertise:</span> Our expert counselors possess in-depth knowledge of global education systems in the USA, UK, Canada, Australia, Germany, and more.</li>
          <li><span style={{fontWeight:"bold"}}>Direct University Partnerships:</span> We represent hundreds of top-tier international universities, offering students a wide array of choices.</li>
          <li><span style={{fontWeight:"bold"}}>Personalized Approach:</span> We analyze each student's academic background, financial situation, and career goals to offer tailored advice.</li>
          <li><span style={{fontWeight:"bold"}}>Ethical Practices:</span> Our consultancy adheres to ethical and honest practices, ensuring complete transparency in university applications and visa procedures.</li>
        </ul>
        </div>

        <p className="about-footer">
          <span style={{fontWeight:"bold"}}>Our Vision:</span>To be the most trusted and reachable international educational catalyst in India, setting the highest standards in student success and global mobility.
        </p>
      </div>
    </section>
  );
};

export default About;
