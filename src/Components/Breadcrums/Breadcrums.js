import React from "react";
import './Breadcrums.css';
import { Link } from "react-router-dom";
import arrow_icon from "../Assets/breadcrum_arrow.png";

const Breadcrums = ({ product }) => {
  if (!product) return null;

  return (
    <div className="breadcrums">
      <Link to="/">HOME</Link> <img src={arrow_icon} alt="arrow" /> 
      <Link to="/shop">SHOP</Link> <img src={arrow_icon} alt="arrow" /> 
      <Link to={`/shop/${product.category}`}>{product.category}</Link> <img src={arrow_icon} alt="arrow" /> 
      {product.name}
    </div>
  );
};

export default Breadcrums;
