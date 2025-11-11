import React, { useState, useEffect } from "react";
import Card from "../../../companents/CARD/CardBox";
import "./category.css";

const Categories = ({ addToCart, addToWishlist }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const API_URL =
    "https://68fd030896f6ff19b9f6fa23.mockapi.io/api/v1/products/Kontaktaz";

  // API-dən məhsulları çəkmək
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
        const uniqueCats = [...new Set(data.map((item) => item.category))].slice(0, 7);
        setCategories(uniqueCats);
        if (uniqueCats.length > 0) {
          setSelectedCategory(uniqueCats[0]);
        }
      });
  }, []);

  // Filter və sort effekti
  useEffect(() => {
    if (!selectedCategory) return;

    let filtered = allProducts.filter((p) => p.category === selectedCategory);

    if (sortOrder === "asc") {
      filtered.sort((a, b) => parseFloat(a["next-price"]) - parseFloat(b["next-price"]));
    } else if (sortOrder === "desc") {
      filtered.sort((a, b) => parseFloat(b["next-price"]) - parseFloat(a["next-price"]));
    }

    setDisplayProducts(filtered);
  }, [allProducts, selectedCategory, sortOrder]);

  return (
    <section className="categories-section">
      <h2 className="section-title">Məhsul Kateqoriyaları</h2>

      {/* Kateqoriya düymələri */}
      <div className="categories-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort düymələri */}
      <div className="sort-buttons">
        <button
          className={sortOrder === "asc" ? "active" : ""}
          onClick={() => setSortOrder("asc")}
        >
          Ucuzdan Bahaliya
        </button>
        <button
          className={sortOrder === "desc" ? "active" : ""}
          onClick={() => setSortOrder("desc")}
        >
          Bahalıdan Ucuza
        </button>
      </div>

      {/* Məhsul kartları */}
      <div className="cards-scroll">
        {displayProducts.length > 0 ? (
          displayProducts.map((product) => (
            <Card
              key={product.id}
              image={product.image}
              name={product.name}
              nextPrice={product["next-price"]}
              prevPrice={product["prev-price"]}
              variant="wide"
              onHeartClick={() => addToWishlist(product)}
              onCartClick={() => addToCart(product)}
            />
          ))
        ) : (
          <p>Bu kateqoriyada məhsul yoxdur.</p>
        )}
      </div>
    </section>
  );
};

export default Categories;