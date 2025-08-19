import React from "react";
import "./NewsLetter.css";

const NewsLetter = () => {
  return (
    <section className="newsletter">
      <h1 className="newsletter-title">Get Exclusive Offers in Your Email</h1>
      <p className="newsletter-subtitle">Subscribe to our newsletter and stay updated</p>

      <div className="newsletter-input-box">
        <input 
          type="email" 
          placeholder="Enter your email ID" 
          className="newsletter-input"
        />
        <button className="newsletter-button">Subscribe</button>
      </div>
    </section>
  );
};

export default NewsLetter;
