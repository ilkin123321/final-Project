import React from "react";
import "./whishlist.css";

const WhishList = ({ wishlistItems, removeFromWishlist }) => {
  return (
    <div className="wishlist-container">
      <h2>Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p>Wishlist boşdur</p>
      ) : (
        <ul>
          {wishlistItems.map((item) => (
            <li key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.name} className="wishlist-img" />
              <span>{item.name}</span>
              <button onClick={() => removeFromWishlist(item.id)}>Sil</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WhishList;