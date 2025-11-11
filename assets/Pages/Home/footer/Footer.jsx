import React from "react";
import Inbox from "../../../companents/Inbox/Inbox";
import './footer.css'
import { FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaSquareYoutube } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { FaLocationDot } from "react-icons/fa6";
import { SiMarketo } from "react-icons/si";

const Footer = () => {
  const openMap = () => {
    window.open(
      "https://www.google.com/maps/place/Kontakt+Home/@40.409264,49.867092,15z/",
      "_blank"
    );
  };

  const contactService = () => {
    window.open(
      "https://kontakt.az/az/musteri-xidmeti",
      "_blank"
    );
  };

  return (
    <footer className="footer">
      <div className="footer-columns">

        <Inbox 
          title={"Kontakt"}
          links={["Şirkət haqqında", "Karyera", '"Qarabağ" proqramı', 'Kontakt Video']}
        />

        <Inbox 
          title={"Müştəriyə dəstək"}
          links={[
            'Çatdırılma və ödəmə',
            'Geri qaytarma',
            'Hissə-hissə ödəniş',
            'Konfidensiallıq siyasəti'
          ]}
        />

        <Inbox
          title={"Xidmət və servislər"}
          links={[
            'Online Trade-in',
            'Ən yaxşı qiymətə zəmanət!',
            'Korporativ satışlar'
          ]}
        />

        <div className="component-3">
          <Inbox 
            title={"Əlaqə"} 
            span={[
              <div className="phone-location-wrapper" key="contact">
                <span className="phone" onClick={contactService}>
                  <span className="asterisk">*</span>6060
                </span>
                <div className="location-box" onClick={openMap}>
                  <FaLocationDot className="location-icon" />
                  <span className="map-text">Xəritə</span>
                </div>
              </div>
            ]}
          />

          <Inbox 
            title={"Bizimlə qalın"} 
            icons={[
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF className="social-icon" /></a>,
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><AiFillInstagram className="social-icon" /></a>,
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaSquareYoutube className="social-icon" /></a>,
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer"><IoLogoWhatsapp className="social-icon" /></a>,
              <a href="https://t.me/" target="_blank" rel="noopener noreferrer"><FaTelegram className="social-icon" /></a>,
              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer"><AiFillTikTok className="social-icon" /></a>
            ]}
          />

          <Inbox 
            title={"Təhlükəsiz alış-veriş"} 
            span={[
              <div className="visa-box" key="visa">
                <SiMarketo className="visa-icon" />
                <span className="visa-text">VISA</span>
              </div>
            ]}
          />
        </div>
      </div>

      <div className="footer-end">
        <span>© Kontakt 2025</span> 
        <img src="https://kontakt.az/static/version1761557024/frontend/Swissup/breeze-customized/az_Latn_AZ/images/logo/euronics-footer-logo.svg" alt="logo" />
      </div>
    </footer>
  );
};

export default Footer;