import React from "react";
import "../index.css";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    isCartOpen,
    openCart,
    closeCart,
    cartItems,
    clearCart,
    deleteFromCart,
    updateQuantity,
  } = useCart();

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  return (
    <>
      <button className="cart-button" onClick={openCart}>
        <span className="cart-icon">🛒</span>
        <span className="cart-count">{cartItems.length}</span>
      </button>

      {isCartOpen && (
        <div className="modal-overlay" onClick={closeCart} role="presentation">
          <div
            className="modal-content cart-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="cart-header">
              <h2 className="cart-title">Your Cart</h2>
              <button
                type="button"
                className="cart-close-btn"
                onClick={closeCart}
                aria-label="Close cart"
              >
                ×
              </button>
            </header>

            <div className="cart-items">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div className="cart-item" key={item.product._id}>
                    <img
                      src={`http://localhost:3000${item.product.image}`}
                      alt={item.product.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <span className="cart-item-name">
                          {item.product.name}
                        </span>
                        <button
                          type="button"
                          className="cart-item-delete"
                          onClick={() => deleteFromCart(item.product._id)}
                        >
                          ×
                        </button>
                      </div>

                      <div className="cart-item-price">
                        ${item.product.price}
                      </div>

                      <div className="cart-item-quantity-controls">
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.product._id, item.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span className="cart-item-quantity">
                          {item.quantity}
                        </span>
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.product._id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="cart-empty">Your cart is empty!</p>
              )}
            </div>

            <div className="cart-summary">
              <div className="cart-summary-row total">
                <span>Total</span>
                <span className="cart-summary-value">
                  {totalPrice.toFixed(2)} $
                </span>
              </div>
            </div>

            <footer className="cart-footer">
              <button
                type="button"
                className="clear-cart-btn"
                onClick={clearCart}
              >
                Clear All
              </button>
              <button type="button" className="checkout-btn">
                Checkout
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
