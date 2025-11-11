import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainPage from "./MainPage";
import Detail from "./assets/Pages/Detail/Detail";

import OnlineTradeIn from './assets/Pages/Detail/OnlineTradein/OnlineTradeIn';
import Magazalar from './assets/Pages/Detail/Magazalar/Magazalar';
import KorporativSatışlar from './assets/Pages/Detail/Korporativsatislar/Korporativsatislar';
import QarabagProgrami from './assets/Pages/Detail/KarabagProqram/KarabagPrograme';
import AboutCompany from './assets/Pages/Detail/AboutTheCompany/AboutTheCompany';
import DeliveryAndPayment from './assets/Pages/Detail/Deliveryandpayment/DeliveryAndPayment';
import ReturnPolicy from './assets/Pages/Detail/ReturnPolicy/ReturnPolicy';
import InstallmentTerms from './assets/Pages/Detail/InstallmentTerms/InstallmentTerms';
import PrivacyPolicy from "./assets/Pages/Detail/PrivacyPolicy/PrivacyPolicy.jsx";
import BestPriceGuarantee from "./assets/Pages/Detail/BestPriceGuarantee/BestPriceGuarantee.jsx";
import AddToCard from "./assets/Pages/Detail/AddToCart/AddToCard.jsx";
import WhishList from "./assets/Pages/Detail/Whislist/WhishList.jsx";

const App = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlistItems")) || [];
    setWishlistItems(savedWishlist);

    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const removeFromWishlist = (id) => {
    const updatedList = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updatedList);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainPage
              wishlistItems={wishlistItems}
              setWishlistItems={setWishlistItems}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route path="detail">
          <Route path="onlinetradein" element={<OnlineTradeIn />} />
          <Route path="magazalar" element={<Magazalar />} />
          <Route path="korporativsatislar" element={<KorporativSatışlar />} />
          <Route path="qarabagprogrami" element={<QarabagProgrami />} />
          <Route path="aboutcompany" element={<AboutCompany />} />
          <Route path="deliveryandpayment" element={<DeliveryAndPayment />} />
          <Route path="returnpolicy" element={<ReturnPolicy />} />
          <Route path="installmentterms" element={<InstallmentTerms />} />
          <Route path="privacypolicy" element={<PrivacyPolicy />} />
          <Route path="bestpriceguarantee" element={<BestPriceGuarantee />} />
          <Route path="addtocard" element={<AddToCard />} />
          <Route
            path="whislist"
            element={
              <WhishList
                wishlistItems={wishlistItems}
                removeFromWishlist={removeFromWishlist}
              />
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;