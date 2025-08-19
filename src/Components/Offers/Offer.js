import React from "react";
import "./Offer.css";
import exclusiveImage from "../Assets/exclusive_image.png";

const Offer = () => {
  return (
    <section className="offer">
      <div className="offer-left">
        <h1>Exclusive</h1>
        <h1>Offers for You</h1>
        <p>Only on Best Seller Products</p>
        <button className="offer-btn">Check Now</button>
      </div>

      <div className="offer-right">
        <img src={exclusiveImage} alt="Exclusive Offer Banner" />
      </div>
    </section>
  );
};

export default Offer;
