
import React from "react";
import "./deliveryandpayment.css";

const DeliveryPayment = () => {
  return (
    <section className="delivery-section">
      <div className="header-box">
        <h1>Çatdırılma və ödəmə</h1>
      </div>
      <div className="delivery-content-box">
        <p className="black">Çatdırılma</p>
        <p>Çatdırılma göstərilən ünvana saat 10:00-18:00 aralığında həyata keçirilir.</p>
        <p>Çatdırılma üçün razılaşdırılmış vaxtda göstərilən ünvanda olmağınız vacibdir.</p>
        <p>Onlayn sifariş təsdiqləndikdən sonra çatdırılma vaxtı üçün müştəri ilə əlavə əlaqə qurulacaq.</p>
        <p>Müştəri məhsulu qəbul edə bilməzsə, məhsul 7 gün ərzində saxlanılır. Bu müddət bitdikdən sonra sifariş ləğv edilir.*</p>
        <p className="black">Sifarişin Təhvil Verilməsi</p>
        <p>Çatdırılma, dəhlizlərdə və keçidlərdə maneə olmadığı halda ünvan daxilində yerinə yetirilir.</p>
        <p>Keçidlərin, qapıların, dəhlizlərin ölçüləri məhsulun qablaşdırmasından ən azı 5 sm böyük olmalıdır.</p>
        <p>Əgər şərait məhsulun daşınmasına imkan vermirsə, məhsul ünvanın ən yaxın nöqtəsinə təhvil verilir.</p>
        <p>Kuryer:</p>
        <ul>
          <li>Ərazi təmizliyi və obyektlərin yer dəyişməsi ilə məşğul olmur.</li>
          <li>Məhsulların istifadə qaydaları, quraşdırılması və tənzimlənməsi barədə məsləhət vermir.</li>
        </ul>
        <p>Sifarişin qəbul zamanı:</p>
        <ul>
          <li>Məhsulun xarici görünüşünü və qablaşdırmasını yoxlamaq hüququnuz var.</li>
          <li>Məhsul sayını yoxlamaq hüququnuz var.</li>
          <li>Komplektasiyanı və sənədlərin mövcudluğunu yoxlamaq hüququnuz var.</li>
        </ul>
        <p>Ödəniş üsulları:</p>
        <ul>
          <li>Bank kartı ilə onlayn ödəniş</li>
          <li>"Kontakt"dan hissə-hissə ödəniş</li>
          <li>KapitalBank (BirBank) taksit kartı</li>
          <li>Unibank (Albalı, UCard) taksit kartı</li>
          <li>ABB (TamKart) taksit kartı</li>
          <li>Bank of Baku (BolKart) taksit kartı</li>
          <li>Yapı Kredi Bank (WorldCard) taksit kartı</li>
          <li>Sifarişi təhvil alarkən bank kartı ilə və ya nağd ödəniş</li>
          <li>Apple Pay və Google Pay</li>
        </ul>
      </div>
    </section>
  );
};

export default DeliveryPayment;
