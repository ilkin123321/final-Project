import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Home/header/Header';
import Footer from '../Home/footer/Footer';

const Detail = () => {
  return (
    <div>
      <Header /> {/* Hər zaman görünəcək */}
      
      <main>
        <Outlet /> {/* Alt səhifələr buraya render olunacaq */}
      </main>

      <Footer /> {/* Hər zaman görünəcək */}
    </div>
  );
};

export default Detail;
