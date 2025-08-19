import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="info-page">
      <h1>Classic Cotton Clothes</h1>
      
      <p>
        Refresh your wardrobe with our <strong>Classic Cotton Clothes</strong> — combining comfort, style, and durability for Men, Women, and Kids. 
        Made from 100% premium breathable cotton, these clothes keep everyone comfortable all day long. Their timeless design makes them suitable 
        for casual outings, office wear, or semi-formal occasions.
      </p>

      <p>
        Each piece features quality stitching and a versatile design, ensuring a polished look whether paired with jeans, chinos, leggings, or layered 
        with jackets and blazers. Available in a variety of colors and sizes, these clothes adapt effortlessly to every personal style.
      </p>

      <p>
        Designed with sustainability in mind, our cotton is ethically sourced and eco-friendly, so you can enjoy fashion responsibly without compromising on quality.
      </p>

      <h3>Product Features:</h3>
      <ul className="product-details">
        <li><strong>Material:</strong> 100% Premium Cotton</li>
        <li><strong>Fit:</strong> Comfortable and suitable for all ages</li>
        <li><strong>Care:</strong> Machine wash cold, easy to maintain</li>
        <li><strong>Available Colors:</strong> Multiple options for Men, Women, and Kids</li>
        <li><strong>Sizes:</strong> S, M, L, XL, XXL (varies by category)</li>
        <li><strong>Occasion:</strong> Casual, Office, Semi-Formal, Daily Wear</li>
      </ul>

      <h3>Styling Tips:</h3>
      <ul>
        <li>Pair with jeans, chinos, or leggings for a relaxed casual look.</li>
        <li>Layer under jackets or blazers for a smart outfit.</li>
        <li>Add accessories like scarves, hats, or shoes to personalize your style.</li>
      </ul>

    </div>
  );
};

export default About;
