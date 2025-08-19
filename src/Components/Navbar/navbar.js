import React, { useState, useContext } from "react";
import "./navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { getTotalCartCount } = useContext(ShopContext);

  const handleMenuClick = (item) => {
    setActiveMenu((prevItem) => (prevItem === item ? "" : item));
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const menuItems = ["Shop", "Men", "Women", "Kids"];

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" />
        <h1 className="wearly-logo">Trendify</h1>
      </div>

      <div className="hamburger" onClick={toggleMobileMenu}>
        &#9776;
      </div>

      <ul className={`nav-menu ${mobileMenuOpen ? "open" : ""}`}>
        {menuItems.map((item) => (
          <li key={item}>
            <Link
              to={`/${item === "Shop" ? "" : item.toLowerCase()}`}
              className={`nav-link ${activeMenu === item ? "float-text" : ""}`}
              onClick={() => handleMenuClick(item)}
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
        <Link to="/cart">
          <div className="cart-icon-wrapper">
            <img src={cart_icon} alt="Cart" />
            <div className="nav-cart-count">{getTotalCartCount()}</div>
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
