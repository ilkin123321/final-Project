import React, { useEffect, useState } from "react";
import "./addtocard.css";

const AddToCard = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems"));
    if (savedCart && Array.isArray(savedCart)) {
      setCartItems(savedCart);
    }
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  return (
    <div className="cart-container">
      <h2>Səbət</h2>
      {cartItems.length === 0 ? (
        <p>Səbət boşdur</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-info">
                <span className="cart-name">{item.name}</span>
                <span className="cart-price">{item["next-price"]}₼</span>
              </div>
              <button
                className="cart-remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Sil
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AddToCard;