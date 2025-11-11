import React, { useEffect, useState } from "react";
import "./pagination.css";

const ProductList = ({ wishlistItems, setWishlistItems, cartItems, setCartItems }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  useEffect(() => {
    fetch("https://690c1ccf6ad3beba00f73fc7.mockapi.io/myproduct")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Xəta:", err));
  }, []);

  // unikal kategoriyalar
  const categories = [...new Set(products.map((p) => p.category))];

  // seçilmiş kateqoriyaya görə məhsullar
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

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
    <div className="product-page">
      {/* Kategoriya menyusu */}
      <div className="category-menu">
        {categories.map((category, index) => (
          <button
            key={index}
            className={'category-btn ${selectedCategory === category ? "active" : ""}'}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
        <button
          className={'category-btn ${selectedCategory === "" ? "active" : ""}'}
          onClick={() => handleCategoryClick("")}
        >
          Hamısı
        </button>
      </div>

      <div className="product-container">
        {currentProducts.map((product) => {
          const discount =
            Math.round(
              ((product["previous-price"] - product["next-price"]) /
                product["previous-price"]) *
                100
            ) || 0;

          return (
            <div className="product-card" key={product.id}>
              <div className="heart-icon" onClick={() => handleAddToWishlist(product)}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1077/1077035.png"
                  alt="wishlist"
                />
              </div>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <h3 className="product-name">{product.name}</h3>
              <p className="product-category">{product.category}</p>

              <div className="price-box">
                <span className="previous-price">{product["previous-price"]}₼</span>
                <span className="next-price">{product["next-price"]}₼</span>
              </div>

              <p className="discount-text">Endirim: %{discount}</p>

              <button className="buy-btn" onClick={() => handleAddToCart(product)}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/833/833314.png"
                  alt="cart"
                  className="cart-icon"
                />
                Səbətə əlavə et
              </button>
            </div>
          );
        })}
      </div>

      <div className="pagination">
        {Array.from({ length: Math.ceil(filteredProducts.length / productsPerPage) }).map((_, index) => (
          <button
            key={index}
            onClick={() => paginate(index + 1)}
            className={'page-btn ${currentPage === index + 1 ? "active" : ""}'}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductList;