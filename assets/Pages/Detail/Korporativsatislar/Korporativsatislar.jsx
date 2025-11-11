import React from "react";
import "./Korporativsatislar.css";

const companies = [
  { img: "https://kontakt.az/media/wysiwyg/Basqal_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Marxal_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Shabran_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Aztelekom_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Baktelecom_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Yelo_2.png" },
  { img: "https://kontakt.az/media/wysiwyg/Unibank_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/UBOC_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/AccessBank_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Stp_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/ADY_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/ARAZ_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Millikart_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Workplace_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Kristal_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Papa_Johns_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Veys_lo_lu_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Improtex_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Tabaterra_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Pashakapital_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Azza_2.png" },
  { img: "https://kontakt.az/media/wysiwyg/Sirab_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Rossman_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Agro-West_1.png" },
  { img: "https://kontakt.az/media/wysiwyg/Azercell_1.png" }
];

const KorporativSatışlar = () => {
  return (
    <section className="corporate-section">
      <div className="corporate-header">
        <h1>Korporativ Satışlar</h1>
      </div>

      <div className="corporate-content-logos">
        <div className="corporate-text">
          <p> Biz müxtəlif növ yüksək keyfiyyətli rəqəmsal və məişət texnikasının, həmçinin mebellərin pərakəndə satışını həyata keçirməklə yanaşı korporativ müştərilərlə əməkdaşlığa xüsusi diqqət yetiririk.</p>
          <p> Hal-hazırda 2000-dən çox korporativ müştəri sayı ilə nəinki Azərbaycan bazarında, hətta Qafqazda da qısa müddət ərzində lider mövqelərdən birini tutmağı bacarmışıq.</p>
          <p>Korporativ sahədə fərdi yanaşma prinsipi ilə hərəkət edirik və partnyor şirkətlər üçün eksklüziv şərtlərlə əməkdaşlıq təkliflərimiz aşağıdakı kimidir:</p>
          <p> Əməkdaşlıq etdiyimiz şirkətlər üçün xüsusi endirimli qiymətlər;</p>
          <p>Korporativ müştərilərə kreditlə satış xidməti;</p>
          <p> Əməkdaşlıq müddətində ödənişlərini köçürmə yolu ilə edə bilmək imkanı;</p>
          <p> Telefon, notbuk, kondisioner, mikrodalğalı soba və bu kimi digər elektrotexnika vasitələrinin təmini;</p>
          <p>Dispenser, printer və bu kimi ofis avadanlıqlarını əldə etmək imkanı;</p>
          <p> Saytımızda əks olunan məhsullarla yanaşı, orada mövcud olmayan məhsulları belə öncədən sifarişlə əldə edə bilmə imkanı.</p>
          <p>Bizimlə əməkdaşlıq etmək üçün aşağıdakı əlaqə vasitələrindən sənə uyğun olanını seçə bilərsən:</p>
          <p> Aşağıdaki nömrə ilə əlaqə saxlamaqla: +994102607432</p>
          <p>Poçt ünvanımıza yazmaqla: corporate-sales@abc-telecom.az</p>
        </div>

        <div className="corporate-logos">
          {companies.map((company, idx) => (
            <img key={idx} src={company.img} alt={`Logo ${idx}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default KorporativSatışlar;
