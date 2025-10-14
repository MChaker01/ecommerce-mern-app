import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductPage = () => {
  // 1. Récupérer l'ID depuis l'URL
  const { id } = useParams();

  // 2. Créer le state pour stocker le produit
  const [product, setProduct] = useState({});
  const [error, setError] = useState("");

  // ← Récupérer addToCart depuis le Context
  const { addToCart } = useCart();

  // 3. useEffect pour fetch les données
  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error(`HTTP Error Status : ${response.status}`);
        }

        const productData = await response.json();

        setProduct(productData);
      } catch (error) {
        console.error("A network error has occurred:", error);
        setError("Unable to load product. Please try again later.");
      }
    };

    getProduct();
  }, [id]);

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  // 4. Afficher les données (JSX)
  return (
    <div className="product-page">
      <Link to="/" className="back-button">
        <span className="arrow">&larr;</span> Back
      </Link>
      <div className="product-hero">
        <img
          src={`http://localhost:3000${product.image}`}
          alt={product.name}
          className="product-hero-image"
        />
      </div>

      <div className="product-info">
        <h1 className="product-title">{product.name}</h1>
        <p className="product-description">{product.description}</p>

        <div className="product-page-details">
          <span className="product-page-price">${product.price}</span>
          <span
            className={`product-page-stock ${
              product.stock > 0 ? "in-stock" : "out-stock"
            }`}
          >
            {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
          </span>
        </div>

        <button
          className="add-to-cart-btn"
          disabled={product.stock <= 0}
          onClick={() => addToCart(product)}
        >
          {product.stock > 0 ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </div>
  );
};

export default ProductPage;
