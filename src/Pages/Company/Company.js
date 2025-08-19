import React from "react";
import "./Company.css";

const Company = () => {
  return (
    <section className="zyntrix-company-section">
      <div className="zyntrix-container">
        <h1 className="zyntrix-title">About Zyntrix.tech</h1>
        <p className="zyntrix-subtitle">
          Zyntrix.tech is a cutting-edge technology company delivering innovative digital solutions for businesses worldwide. 
          We specialize in software development, AI integration, and cloud-based platforms to empower enterprises to thrive in the digital era.
        </p>

        <div className="zyntrix-grid">
          <div className="zyntrix-card">
            <h3>Our Story</h3>
            <p>
              Founded in 2025, Zyntrix.tech was created to bridge the gap between technology and business innovation. 
              Today, we serve clients across multiple industries with transformative solutions and a commitment to excellence.
            </p>
          </div>

          <div className="zyntrix-card">
            <h3>Our Expertise</h3>
            <p>
              We provide end-to-end technology solutions including custom software, AI-driven analytics, cloud services, 
              and enterprise automation, helping organizations optimize performance and growth.
            </p>
          </div>

          <div className="zyntrix-card">
            <h3>Our Culture</h3>
            <p>
              Innovation, collaboration, customer-centricity, and continuous learning define the Zyntrix.tech way. 
              We foster a culture where creativity meets technology to solve real-world challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Company;
