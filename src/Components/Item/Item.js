import React from "react";
import "./Item.css";

const Item = ({ id, name, image, new_price, old_price }) => {
  return (
    <div className="item">
      <img src={image} alt={name} />
      <h3 className="item-name">{name}</h3>
      <div className="item-price">
        <span className="new-price">${new_price}</span>
        <span className="old-price">${old_price}</span>
      </div>
    </div>
  );
};

export default Item;
