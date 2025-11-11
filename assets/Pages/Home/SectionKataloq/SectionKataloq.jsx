import React, { useEffect, useState } from "react";
import "./sectionkataloq.css";
import { LuSmartphone } from "react-icons/lu";
import { FaTv } from "react-icons/fa";
import { MdComputer } from "react-icons/md";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { BsSmartwatch } from "react-icons/bs";
import { FaPlateWheat } from "react-icons/fa6";
import { CiText } from "react-icons/ci";

const SectionKataloq = ({ wishlistItems = [], setWishlistItems, cartItems, setCartItems }) => {
  const [data, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    fetch("https://690c1ccf6ad3beba00f73fc7.mockapi.io/myproduct")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("API Error:", err));
  }, []);

  const handleCategoryHover = (category) => {
    setSelectedCategory(category);
    const filtered = data.filter(
      (item) => item.category?.trim().toLowerCase() === category.toLowerCase()
    );
    setFilteredData(filtered.slice(0, 5));
  };

  const handleAddToWishlist = (item) => {
    if (!wishlistItems.some((i) => i.id === item.id)) {
      const updatedList = [...wishlistItems, item];
      setWishlistItems(updatedList);
      localStorage.setItem("wishlistItems", JSON.stringify(updatedList));
    }
  };

  const handleAddToCart = (item) => {
    if (!cartItems.some((i) => i.id === item.id)) {
      const updatedCart = [...cartItems, item];
      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    }
  };

  const categories = [
    { name: "Smartfonlar", icon: <LuSmartphone className="sk-cat-icon" /> },
    { name: "Televizorlar", icon: <FaTv className="sk-cat-icon" /> },
    { name: "Notbuklar", icon: <MdComputer className="sk-cat-icon" /> },
    { name: "Qulaqlıqlar", icon: <TfiHeadphoneAlt className="sk-cat-icon" /> },
    { name: "Saatlar", icon: <BsSmartwatch className="sk-cat-icon" /> },
    { name: "İqlim texnikası", icon: <FaPlateWheat className="sk-cat-icon" /> },
    { name: "Aksessuarlar", icon: <CiText className="sk-cat-icon" /> },
  ];

  return (
    <section className="sk-section">
      <div className="sk-container">
        <div className="sk-left">
          <ul>
            {categories.map((cat, index) => (
              <li
                key={index}
                onMouseEnter={() => handleCategoryHover(cat.name)}
                className={selectedCategory === cat.name ? "sk-active-category" : ""}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sk-right">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div key={item.id} className="sk-card">
                <div className="sk-card-img">
                  <img src={item.image} alt={item.name} />
                  <img
                    src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-wishlist.svg"
                    alt="heart"
                    className="sk-heart-icon"
                    onClick={() => handleAddToWishlist(item)}
                  />
                </div>
                <div className="sk-card-info">
                  <h4>{item.name}</h4>
                  <div className="sk-cat-price">
                    <span className="sk-cat-prev">{item["previous-price"]}₼</span>
                    <span className="sk-cat-now">{item["next-price"]}₼</span>
                  </div>
                  <p className="sk-discount">
                    Endirim:{" "}
                    {(
                      ((item["previous-price"] - item["next-price"]) /
                        item["previous-price"]) *
                      100
                    ).toFixed(0)}
                    %
                  </p>
                  <button
                    className="sk-cat-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    <img
                      src="https://kontakt.az/static/version1760442461/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-cart-minicart.svg"
                      alt="cart"
                      className="sk-cart-icon"
                    />
                    Səbətə əlavə et
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="sk-no-products">Kateqoriyaya aid məhsul yoxdur</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SectionKataloq;