
import React from "react";
import "./BestPriceGuarantee.css";

const BestPriceGuarantee = () => {
  
  const formatTextWithDot = (text) => {
    return text.split(" ").map((word, index) => {
      if (word.includes(":")) {
        const parts = word.split(":");
        return (
          <React.Fragment key={index}>
            {parts[0]}:<span className="black-dot">•</span>{" "}
          </React.Fragment>
        );
      }
      return word + " ";
    });
  };

  return (
    <section className="section-container">
      
      <div className="header-div">
        <h1>Best Price</h1>
      </div>

      
      <div className="content-div">
        <p>
          {formatTextWithDot(
            "Ən yaxşı qiymətə zəmanət! İstər smartfon, istər televizor, məişət texnikası, mebel və digər məhsullar – fərq etməz, ən yaxşı qiymət bizdədir! Biz qiymətə 100% yox, 120% zəmanət veririk!"
          )}
        </p>
        <p>
          {formatTextWithDot(
            "Bəli, istənilən məhsulu digər rəsmi şəbəkələrdə daha ucuz tap, bizdən qiymət fərqinin 120%-nə endirim eldə et! Əgər mağazalarımızdan alış-veriş etməyi planlayırsansa və digər rəsmi şəbəkələrin birində – pərakəndə və ya onlayn mağazada həmin məhsulu daha ucuz qiymətə tapmısansa, aradakı fərqin 120%-i qədər endirim əldə edəcəksən."
          )}
        </p>
        <p>
          {formatTextWithDot(
            "Kampaniya həm nağd, həm hiss-hissə, həm də taksit kartları ilə alınan bütün məhsullara şamil edilir."
          )}
        </p>
        <p>
          {formatTextWithDot(
            "Onlayn şəkildə endirim almaq üçün 'Əlavə Qeyd' bölməsində digər rəsmi şəbəkələrdə gördüyün məhsulun linkini bizə göndər."
          )}
        </p>
        <p>
          {formatTextWithDot(
            "Aşağıdakı şərtlər yerinə yetirildiyi təqdirdə məhsulları digər rəsmi şəbəkələrin təklif etdiyi qiymətə əldə olunması mümkündür:"
          )}
        </p>
        <ul>
          <li>Daha ucuz qiymət 2 və daha artıq mağazası olan digər rəsmi şəbəkələrdə qeydə alınıbsa.</li>
          <li>"Kontakt" və digər rəsmi şəbəkələrin təklif etdiyi məhsul tamamilə eynidirsə (məhsulun adı, modeli, əsas texniki xüsusiyyətləri, komplektasiya, rəng və eyni taksit kartları ilə aylara bölünmə aralığı).</li>
          <li>Müqayisə oflayn və onlayn qiymətlərdədirsə, digər rəsmi şəbəkə qiyməti belə təsdiqlənir: şəbəkənin rəsmi veb saytındakı məhsulu göstərdikdə, orijinal reklam materialı göstərdikdə, mağazada çəkilmiş məhsulun fotoşəkilini göstərdikdə.</li>
          <li>Müqayisə zamanı aşağıdakılar nəzərə alınır: digər rəsmi şəbəkələrdə daha ucuz olduğu iddia edilən məhsul "Kontakt" mağazalarında təklif olunan məhsulla tamamilə eynilik təşkil etməlidir; məhsul yeni olmalıdır (qablaşdırma qüsursuz, tam komplektasiya olmalıdır); "Vitrin nümunəsi" və "Tükənməkdə olan" məhsul olmamalıdır; digər rəsmi şəbəkələrdə olan qiymət təklifi səhv və saytın texniki nasazlığ səbəbilə ilə əlaqəli olmamalıdır.</li>
          <li>Şirkət müvafiq bir təsdiq olmadıqda və ya digər rəsmi şəbəkələrin qiymət təklifinin uyğunluğunu yoxlamaq mümkün olmadıqda və ya məhsul olmadıqda endirim etməkdən imtina etmək hüququna malikdir.</li>
          <li>Kampaniyada yalnız fiziki şəxslər iştirak edir</li>
          <li>Kampaniya qaydaları əvvəlcədən xəbərdarlıq edilmədən dəyişdirilə bilər.</li>
          <li>Kampaniya müddətsizdir.</li>
        </ul>
      </div>
    </section>
  );
};

export default BestPriceGuarantee;
