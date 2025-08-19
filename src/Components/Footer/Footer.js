import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import footer_logo from "../Assets/logo_big.png";
import instagram_icon from "../Assets/instagram_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";
import linkedin_icon from "../Assets/linkedin_icon.svg";

const Footer = () => {
  const whatsappNumber = "917877194479";
  const whatsappMessage = "Hii Guys, your Most Welcome to Our Platform..";
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  const instagramLink = "https://instagram.com/sethi__chahar";
  const linkedinLink = "https://www.linkedin.com/in/nikhil-chahar-18a20b25b/";

  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={footer_logo} alt="Logo" />
        <p>Trendify</p>
      </div>

      <nav>
        <ul className="footer-links">
          <li><Link to="/company">Company</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <div className="footer-social-icon">
        <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="footer-icons-container" aria-label="Instagram">
          <img src={instagram_icon} alt="Instagram" />
        </a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="footer-icons-container" aria-label="WhatsApp">
          <img src={whatsapp_icon} alt="WhatsApp" />
        </a>
        <a href={linkedinLink} target="_blank" rel="noopener noreferrer" className="footer-icons-container" aria-label="LinkedIn">
          <img src={linkedin_icon} alt="LinkedIn" />
        </a>
      </div>

      <hr />

      <div className="footer-copyright">
        <p>© 2025 Trendify — All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
