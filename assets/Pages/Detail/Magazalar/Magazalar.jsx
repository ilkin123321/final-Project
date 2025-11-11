import React, { useState } from "react";
import { filialData } from "./filiallar";
import "./Magazalar.css";

const regionMapLinks = {
  Bakı: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.123456!2d49.840000!3d40.395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d5e7c1234ab%3A0x1a2b3c4d5e6f7g!2sBaku%2C%20Azerbaijan!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s",
  Regionlar: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.123456!2d48.000000!3d40.000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4030000000000000%3A0x1234567890abcdef!2sAzerbaijan!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s",
  Gürcüstan: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.123456!2d44.800000!3d41.700000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4030000000000000%3A0xabcdef1234567890!2sGeorgia!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
};

const SectionFiliallar = () => {
  const [selectedRegion, setSelectedRegion] = useState("Bakı");

  return (
    <section className="filial-section">
      <div className="filial-header">
        <h1>Mağazalarımız</h1>
      </div>
      <div className="map-container">
        <iframe
          src={regionMapLinks[selectedRegion]}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Filial Map"
        ></iframe>
      </div>

      <div className="region-selection">
        {Object.keys(filialData).map((region) => (
          <button
            key={region}
            className={`region-btn ${selectedRegion === region ? "active" : ""}`}
            onClick={() => setSelectedRegion(region)}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="filial-boxes">
        {filialData[selectedRegion].map((filial, idx) => (
          <div className="filial-box" key={idx}>
            <h2>{filial.name}</h2>
            <p>{filial.address}</p>
            <p>
              <span className="hours-label">İş saatları:</span>{" "}
              <span className="hours-time">{filial.hours}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionFiliallar;
