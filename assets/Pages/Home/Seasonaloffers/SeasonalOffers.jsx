import React, { useEffect, useState } from "react";
import Card from "../../../companents/CARD/CardBox";
import './Sectionaloffers.css'

const SeasonalOffers = ({ wishlistItems, setWishlistItems, cartItems, setCartItems }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://68fd030896f6ff19b9f6fa23.mockapi.io/api/v1/products/Kontaktaz")
      .then(res => res.json())
      .then(data => {
        const validProducts = data.filter(product => {
          const idNum = parseInt(product.id, 10);
          return idNum >= 1 && idNum <= 42
            && product.image
            && product["next-price"]
            && product["prev-price"]
            && product.name;
        });

        const shuffled = validProducts.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5);

        setProducts(selected);
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const handleAddToCart = (product) => {
    const exists = cartItems.find(item => item.id === product.id);
    if (!exists) {
      const updatedCart = [...cartItems, product];
      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    }
  };

  const handleAddToWishlist = (product) => {
    const exists = wishlistItems.find(item => item.id === product.id);
    if (!exists) {
      const updatedWishlist = [...wishlistItems, product];
      setWishlistItems(updatedWishlist);
      localStorage.setItem("wishlistItems", JSON.stringify(updatedWishlist));
    }
  };

  return (
    <section className="seasonal-offers-section">
      <h2 className="section-title">Mövsüm təklifləri</h2>
      <div className="scroll-container">
        {products.map(product => (
          <div key={product.id} className="card-wrapper">
            <Card
              image={product.image}
              name={product.name}
              nextPrice={product["next-price"]}
              prevPrice={product["prev-price"]}
              variant="wide"
              onHeartClick={() => handleAddToWishlist(product)}
              onCartClick={() => handleAddToCart(product)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SeasonalOffers;