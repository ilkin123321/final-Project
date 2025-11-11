import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './assets/Pages/Home/header/Header';
import Footer from './assets/Pages/Home/footer/Footer';
import Company from './assets/Pages/Home/Company/Company';
import Categories from './assets/Pages/Home/Categorys/Categorys';
import GreatOffer from './assets/Pages/Home/Greatoffer/GreatOffer';
import ExcitingOffers from './assets/Pages/Home/ExcitingOffers/ExcitingOffers';
import BetterTogether from './assets/Pages/Home/Bettertogether/BetterTogether';
import SeasonalOffers from './assets/Pages/Home/Seasonaloffers/SeasonalOffers';
import ChatBox from './assets/companents/ChatBox/ChatBox';
import CaruselSection from './assets/Pages/Home/CaruselSection/CaruselSection';
import Pagination from './assets/Pages/Home/Pagination/Pagination';
import SectionKataloq from './assets/Pages/Home/SectionKataloq/SectionKataloq';
import ReviewSection from './assets/Pages/Home/Rewiew/Rewiew';

const MainPage = ({ wishlistItems, setWishlistItems, cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // Cart-a məhsul əlavə etmək funksiyası
  const handleAddToCart = (product) => {
    // Əgər məhsul artıq cart-da varsa, təkrar əlavə etməyək
    const exists = cartItems.find(item => item.id === product.id);
    if (!exists) {
      const updatedCart = [...cartItems, product];
      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    }
  };

  // Wishlist-ə məhsul əlavə etmək funksiyası
  const handleAddToWishlist = (product) => {
    const exists = wishlistItems.find(item => item.id === product.id);
    if (!exists) {
      const updatedWishlist = [...wishlistItems, product];
      setWishlistItems(updatedWishlist);
      localStorage.setItem("wishlistItems", JSON.stringify(updatedWishlist));
    }
  };

  return (
    <div>
      {/* Header bütün count-lar üçün burada bağlıdır */}
      <Header 
        wishlistItems={wishlistItems} 
        setWishlistItems={setWishlistItems} 
        cartItems={cartItems} 
        setCartItems={setCartItems} 
      />

      {/* SectionKataloq */}
      <SectionKataloq
        wishlistItems={wishlistItems}
        setWishlistItems={setWishlistItems}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      <Company />
      <CaruselSection />

      {/* Categories-ə handle funksiyalarını göndəririk */}
      <Categories 
        addToCart={handleAddToCart} 
        addToWishlist={handleAddToWishlist} 
      />
      <GreatOffer
  wishlistItems={wishlistItems}
  setWishlistItems={setWishlistItems}
  cartItems={cartItems}
  setCartItems={setCartItems}
/>
<ExcitingOffers
  wishlistItems={wishlistItems}
  setWishlistItems={setWishlistItems}
  cartItems={cartItems}
  setCartItems={setCartItems}
/>

  <BetterTogether
  wishlistItems={wishlistItems}
  setWishlistItems={setWishlistItems}
  cartItems={cartItems}
  setCartItems={setCartItems}
/>

<SeasonalOffers
  wishlistItems={wishlistItems}
  setWishlistItems={setWishlistItems}
  cartItems={cartItems}
  setCartItems={setCartItems}
/>
 
      <ChatBox />
      <Pagination  wishlistItems={wishlistItems}
  setWishlistItems={setWishlistItems}
  cartItems={cartItems}
  setCartItems={setCartItems}/>
      <ReviewSection />
      <Footer />
    </div>
  );
};

export default MainPage;