import React from "react";
import { Link } from "react-router-dom";

const Inbox = ({ title, links, icons, span }) => {
  // Footer-dan gələn link adlarına uyğun route xəritəsi
  const linkRoutes = {
    "Şirkət haqqında": "/detail/aboutcompany",
    "Karyera": "https://jobs.glorri.com/companies/abc-telecom",
    '"Qarabağ" proqramı': "/detail/qarabagprogrami",
    "Kontakt Video": "https://www.youtube.com/c/KontaktHome-TV",
    "Çatdırılma və ödəmə": "/detail/deliveryandpayment",
    "Geri qaytarma": "/detail/returnpolicy",
    "Hissə-hissə ödəniş": "/detail/installmentterms",
    "Konfidensiallıq siyasəti": "/detail/privacypolicy",
    "Online Trade-in": "/detail/onlinetradein",
    "Ən yaxşı qiymətə zəmanət!": "/detail/bestpriceguarantee",
    "Korporativ satışlar": "/detail/korporativsatislar",
  };

  return (
    <div className="footer-column">
      {title && <h3>{title}</h3>}

      {links && links.length > 0 && (
        <ul>
          {links.map((link, index) => {
            const path = linkRoutes[link];
            const isExternal = path && path.startsWith("http");

            return (
              <li key={index}>
                {path ? (
                  isExternal ? (
                    <a href={path} target="_blank" rel="noopener noreferrer">
                      {link}
                    </a>
                  ) : (
                    <Link to={path}>{link}</Link>
                  )
                ) : (
                  <span>{link}</span>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {icons && icons.length > 0 && (
        <div className="footer-icons">
          {icons.map((icon, index) => (
            <span key={index} className="icon-inline">{icon}</span>
          ))}
        </div>
      )}

      {span && span.length > 0 && (
        <div className="footer-span">
          {span.map((item, index) => (
            <span key={index} className="span-item">{item}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inbox;
