import React from "react";
import { useNavigate } from "react-router-dom";
import "./Service.css";

const clothingHighlights = [
  {
    title: "Men's Collection",
    description: "Stylish and comfortable outfits for work, casual, and party occasions. Available online and in select stores.",
    icon: "👔",
    link: "/men"
  },
  {
    title: "Women's Collection",
    description: "Trendy and elegant clothing to empower confidence. Shop online or visit our stores to experience premium fabrics.",
    icon: "👗",
    link: "/women"
  },
  {
    title: "Kids' Collection",
    description: "Fun, colorful, and durable clothes for active kids. Available both online and offline.",
    icon: "🧒",
    link: "/kids"
  }
];

const serviceHighlights = [
  {
    title: "🌿 Sustainable Material",
    description: "Eco-friendly cotton sourced responsibly to reduce environmental impact."
  },
  {
    title: "🚚 Fast Delivery",
    description: "Pan-India shipping within 3-5 business days, straight to your doorstep."
  },
  {
    title: "💬 24/7 Support",
    description: "Our support team is always available to help you with sizing, orders, or styling tips."
  }
];

const Service = () => {
  const navigate = useNavigate();

  return (
    <section className="clothes-section">
      <div className="clothes-container">
        <h2 className="clothes-title">Trendify Collections</h2>
        <p className="clothes-subtitle">
          Discover our curated clothing collections designed for Men, Women, and Kids. Available online and in select offline stores.
        </p>

        {/* Clothing Cards */}
        <div className="clothes-grid">
          {clothingHighlights.map((item, index) => (
            <div
              className="clothes-card"
              key={index}
              onClick={() => navigate(item.link)}
              style={{ cursor: "pointer" }}
            >
              <div className="clothes-icon">{item.icon}</div>
              <h3 className="clothes-item-title">{item.title}</h3>
              <p className="clothes-item-description">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Service Highlights */}
        <div className="about-highlights">
          {serviceHighlights.map((item, index) => (
            <div className="highlight-card" key={index}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
