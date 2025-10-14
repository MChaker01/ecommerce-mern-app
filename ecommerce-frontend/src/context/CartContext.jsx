import React, { createContext, useState, useContext } from "react";

// 1. Créer le Context
const CartContext = createContext();

// 2. Créer le Provider (composant qui va envelopper l'app)
export const CartProvider = ({ children }) => {
  // État du panier
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  //
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => {
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const addToCart = (product) => {
    // 1. Chercher si le produit existe déjà dans le panier
    const existingItem = cartItems.find(
      (item) => item.product._id === product._id
    );

    // 2. Si le produit existe, on augmente sa quantité
    if (existingItem) {
      if (existingItem.quantity + 1 > product.stock) {
        alert("This is the maximum stock.");
        return;
      }

      const updatedCart = cartItems.map((item) => {
        return item.product._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item;
      });

      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    } else {
      // 3. Si le produit n'existe pas, on l'ajoute avec quantity: 1
      const updatedCart = [...cartItems, { product, quantity: 1 }];
      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      deleteFromCart(productId);
      return;
    }

    const item = cartItems.find((item) => item.product._id === productId);

    if (item && item.product.stock < newQuantity) {
      newQuantity = item.product.stock;
      alert("This is the maximum stock.");
    }

    const updatedQuantity = cartItems.map((item) =>
      item.product._id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedQuantity);
    localStorage.setItem("cartItems", JSON.stringify(updatedQuantity));
  };

  // delete Product from cart
  const deleteFromCart = (productId) => {
    const updatedCart = cartItems.filter(
      (item) => item.product._id !== productId
    );

    if (window.confirm("delete product from cart ?")) {
      setCartItems(updatedCart);
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    }
  };

  const clearCart = () => {
    if (window.confirm("clear all cart items ?")) {
      setCartItems([]);
      localStorage.removeItem("cartItems");
    }
  };

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    updateQuantity,
    deleteFromCart,
    clearCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};
