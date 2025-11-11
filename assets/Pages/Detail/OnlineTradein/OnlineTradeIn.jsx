import React from 'react';
import './OnlineTradeIn.css';

const OnlineTradeIn = () => {
  return (
    <section className="online-trade-section">
      <div className="online-trade-h1-container">
        <h1>Online Trade-in</h1>
      </div>

      <div className="online-trade-content">
        <div className="content-item">
          <img
            src="https://kontakt.az/media/wysiwyg/2720x400px_AZ_21_08.png"
            alt=""
          />
        </div>

        <div className="content-item">
          <span>Köhnə smartfonu gətir, yeni məhsulu pulsuz apar!</span>
          <p>
            Telefonunun ilkin dəyərini onlayn qiymətləndirək və həmin məbləği seçdiyin
            məhsulun qiymətindən çıxaq. Sən də istədiyin məhsulu ENDİRİMLƏ və ya tam
            PULSUZ götür.
          </p>
        </div>

        <div className="content-item">
          <span>Online Trade-in nədir?</span>
          <p>
            "Kontakt"-ın təqdim etdiyi Online Trade-in xidməti ilə köhnə smartfonunu
            təhvil verərək, yeni bir smartfonu və ya diqər məhsul endirimlə əldə edə
            bilərsən. Bu xidmət, köhnə cihazınızı dəyərləndirib yeni modelə keçməyini
            daha əlçatan edir. Proses, həm vaxtına qənaət edir, həm də büdcənə uyğun
            seçim etməyinə imkan yaradır.
          </p>
        </div>

        <div className="content-item">
          <span>Bu proses bizdə necə həyata keçirilir?</span>
        </div>

        <div className="content-item">
          <span>Addım 1. Müraciət:</span>
          <p>
            Sən bizimlə sayt (Live Chat) və ya sosial şəbəkələr vasitəsilə əlaqə
            saxlaya bilərsən. Müraciət zamanı səndən aşağıdakı məlumatları təqdim
            etməyin xahiş olunur:
          </p>
        </div>

        <div className="content-item">
          <p>1. Məhsulun şəkilləri:</p>
          <div className="dot-line"><span>•</span><p>Ön hissə;</p></div>
          <div className="dot-line"><span>•</span><p>Ekranın sönülü və açıq halda şəkilləri (açıq halda ekran mövzusu ağ rəngdə olmalıdır, piksel problemi olub-olmamasını yoxlamaq üçün);</p></div>
          <div className="dot-line"><span>•</span><p>Arxa hissə;</p></div>
          <div className="dot-line"><span>•</span><p>Sağ və sol hissələr;</p></div>
          <div className="dot-line"><span>•</span><p>Alt və üst hissələr;</p></div>
          <div className="dot-line"><span>•</span><p>Aksesuar və qutusunun şəkilləri (əgər varsa).</p></div>
        </div>

        <div className="content-item">
          <p>
            2. IMEI yoxlanışı və onun ScreenShot-u: telefonun zəng bölməsini aç və
            *#06# kodunu yığ, IMEI nömrəsi avtomatik olaraq ekranda görünəcək.
          </p>
        </div>

        <div className="content-item">
          <p>3. Apple məhsulları üçün əlavə məlumat tələb olunur:</p>
          <div className="dot-line"><span>•</span><p>Batareya səviyyəsi (Pil faiz göstəricisi);</p></div>
          <div className="dot-line"><span>•</span><p>Rəsmi servisdə təmir olunub-olunmaması barədə məlumatlar.</p></div>
        </div>

        <div className="content-item">
          <span>Addım 2. Qiymətləndirmə:</span>
          <p>
            Səndən daxil olan məlumatlar əsasında əməkdaşlarımız məhsulunuzu
            qiymətləndirir və təklif olunan məbləği sənə bildirir. Əgər məbləğ sənin
            üçün uyğundursa, bu məbləğ endirim kimi qeyd olunur və Trade-in Online
            kampaniyası kimi sənədləşdirilir.
          </p>
        </div>

        <div className="content-item">
          <span>Addım 3. Mağazada təsdiq:</span>
          <p>
            Məhsulunu mağazaya gətirdikdən sonra texniki ekspertlərimiz cihazı daxili
            Trade-in qaydalarına uyğun olaraq yoxlayır. Əgər cihazın vəziyyəti ilkin
            qiymətləndirmə ilə eynidirsə, sən sənədləşməni təsdiqləyirsən. Lakin
            əlavə problemlər aşkar edilərsə, qiymət yenidən hesablanır və sənədləşmə
            yenilənir.
          </p>
        </div>

        <div className="content-item">
          <span>Qeyd:</span>
          <div className="dot-line"><span>•</span><p>Online Trade-in xidməti yalnız mağazaya məhsulunuzu gətirməklə (Pick Up) tamamlanır;</p></div>
          <div className="dot-line"><span>•</span><p>Bu proses həm rahat, həm də şəffaf şəkildə təşkil olunub, beləliklə sən köhnə cihazınızı yeni və daha müasir bir cihazla əvəz edə bilərsən! <a href="https://kontakt.az/trade-in">https://kontakt.az/trade-in</a></p></div>
        </div>
      </div>
    </section>
  );
};

export default OnlineTradeIn;
