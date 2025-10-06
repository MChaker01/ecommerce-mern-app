import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/products");

        if (!response.ok) {
          // Si la réponse n'est pas bonne (ex: 404, 500), on lance une erreur.
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("A network error has occurred:", error);
        setError("Unable to load products. Please try again later.");
      }
    };

    fetchProducts();
  }, []);

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="app-container">
      <header className="page-header">
        <h1 className="page-title">Our Products</h1>
        <div className="divider" />
      </header>

      <div className="products-grid">
        {products.map((product, i) => (
          <Link
            to={`/product/${product._id}`}
            style={{ textDecoration: "none" }}
            key={product._id}
          >
            <article className="product-card">
              <div className="product-image-wrapper">
                <img
                  src={`http://localhost:3000${product.image}`}
                  alt={product.name}
                  className="product-image"
                />
                <span className="product-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="product-content">
                <h2 className="product-name">{product.name}</h2>
                <p className="product-description">{product.description}</p>

                <div className="product-meta">
                  <span className="product-price">${product.price}</span>
                  <span
                    className={`product-stock ${
                      product.stock > 0 ? "in-stock" : "out-stock"
                    }`}
                  >
                    {product.stock > 0
                      ? `${product.stock} left`
                      : "Out of stock"}
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
