import React from "react";
import "./CardBox.css";

const Card = ({
  image,
  name,
  nextPrice,
  prevPrice,
  variant,
  onHeartClick,
  onCartClick
}) => {
  const isWide = variant === "wide";

  return (
    <div className={'card ${isWide ? "card-wide" : ""}'}>
      
      <div className="card-info">
        <h3 className="card-name">{name}</h3>
        <div className="prices">
          <p className="next-price">{nextPrice}₼</p>
          <p className="prev-price">{prevPrice}₼</p>
        </div>

        <div className="bottom-actions">
          
          <img
            src="https://kontakt.az/static/version1761741182/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-heart-2.svg"
            alt="wishlist"
            className="wishlist-icon"
            onClick={onHeartClick}
          />
          
          <button className="add-to-cart-btn" onClick={onCartClick}>
            <img
              src="https://kontakt.az/static/version1761741182/frontend/Swissup/breeze-customized/az_Latn_AZ/images/svg-icon-cart-minicart.svg"
              alt="cart"
              className="cart-icon"
            />
            <span>Səbətə at</span>
          </button>
        </div>
      </div>

      
      <div className="card-image">
        <img src={image} alt={name} />
      </div>
    </div>
  );
};

export default Card;