import React, { useEffect, useState } from "react";

const SearchByName = ({ query }) => {
  const [results, setResults] = useState([]);
  const API_URL = "https://68fd030896f6ff19b9f6fa23.mockapi.io/api/v1/products/Kontaktaz";

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(product =>
          product.category.toLowerCase().includes(query.toLowerCase()) ||
          product.name.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered.slice(0, 5)); 
      });
  }, [query]);

  if (results.length === 0) return <div className="search-popup">Heç bir nəticə yoxdur</div>;

  return (
    <div className="search-popup">
      {results.map(item => (
        <div key={item.id} className="search-item">
          <img src={item.image} alt={item.name} />
          <div className="search-info">
            <h4>{item.name}</h4>
            <p>{item["next-price"]} ₼</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchByName;