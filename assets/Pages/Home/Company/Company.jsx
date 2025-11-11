import React, { useState, useEffect } from "react";
import "./Company.css";

const companies = [
  { img: "https://kontakt.az/media/ves/brand/Hp-56f4253c.webp", link: "https://www.hp.com" },
  { img: "https://kontakt.az/media/ves/brand/Canon_nyu-863761d1.webp", link: "https://www.canon.com" },
  { img: "https://kontakt.az/media/ves/brand/Beko_logo-476541da.webp", link: "https://www.beko.com" },
  { img: "https://kontakt.az/media/ves/brand/delonghi_logo_brand-a2f40156.webp", link: "https://www.delonghi.com" },
  { img: "https://kontakt.az/media/ves/brand/kenwood_logo_2-2407f47e.webp", link: "https://www.kenwoodworld.com" },
  { img: "https://kontakt.az/media/ves/brand/nutribull_logo-2694085d.webp", link: "https://www.nutribullet.com" },
  { img: "https://kontakt.az/media/ves/brand/Toshiba-ab509b65.webp", link: "https://www.toshiba.com" },
  { img: "https://kontakt.az/media/ves/brand/Xiaominewlogo-2123f785.webp", link: "https://www.mi.com" },
  { img: "https://kontakt.az/media/ves/brand/Dyson-4724c799.webp", link: "https://www.dyson.com" },
  { img: "https://kontakt.az/media/ves/brand/Tefal-14828313.webp", link: "https://www.tefal.com" },
];

const Company = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % companies.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const offset = index * 80;

  return (
    <div className="carousel-container">
      <div
        className="carousel-track"
        style={{ transform: 'translateX(-${offset}px)' }}
      >
        {companies.concat(companies).map((item, i) => (
          <div className="carousel-item" key={i}>
            <div className="logo-box">
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <img src={item.img} alt={'logo-${i}'} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Company;