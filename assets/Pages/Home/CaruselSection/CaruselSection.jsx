// CaruselSection.jsx
import React from "react";
import "./CaruselSection.css";

/* Swiper imports */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';

/* Swiper css (önəmli) */
import "swiper/css";

const CaruselSection = () => {
  const images1 = [
    "https://kontakt.az/media/dinarys/banner/images/Iphone_17_595x595_23.09.25_1-c206452d.webp",
    "https://kontakt.az/media/dinarys/banner/images/seneyaxiniqaz_1-de92ffc3.webp",
    "https://kontakt.az/media/dinarys/banner/images/Web_Banner_595x595_AZ_1__1-2dfd457d.webp",
  ];

  const images2 = [
    "https://kontakt.az/media/dinarys/banner/images/sayt_AZE_1-02f18247.webp",
    "https://kontakt.az/media/dinarys/banner/images/Artboard_1_copy_10_1_-682ce621.webp",
    "https://kontakt.az/media/dinarys/banner/images/2_Saata_Catdirilma_KV_main_595-2e666740.webp",
  ];

  const commonProps = {
    modules: [Autoplay],
    autoplay: { delay: 2000, disableOnInteraction: false },
    loop: true,
    speed: 700,
    spaceBetween: 18,
    slidesPerView: 1.5, // 1 tam, növbəti yarıdan görünsün
    centeredSlides: false,
    grabCursor: true,
  };

  return (
    <section className="carusel-section">
      <h2 className="title">Tanıtım Bölməsi</h2>

      <div className="carusel-wrapper">
        {/* Birinci karusel */}
        <div className="single-carousel">
          <Swiper {...commonProps} className="my-swiper">
            {images1.map((src, i) => (
              <SwiperSlide key={i}>
                <div className="slide-inner taller">
                  <img src={src} alt={'slide1-${i}'} loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* İkinci karusel */}
        <div className="single-carousel">
          <Swiper {...commonProps} className="my-swiper">
            {images2.map((src, i) => (
              <SwiperSlide key={i}>
                <div className="slide-inner taller">
                  <img src={src} alt={'slide2-${i}'} loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default CaruselSection;