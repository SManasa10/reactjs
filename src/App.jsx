import React, { useState } from "react";
import Header from "./component1/Header.jsx";
import Login from "./component1/Login.jsx";
import Register from "./component1/Register.jsx";
import Cards from "./component1/Cards.jsx";

const initialProducts = [
  { id: 1, name: "Laptop", description: "Powerful laptop with Intel i7 processor and 16GB RAM.", quantity: 5 },
  { id: 2, name: "Headphones", description: "Noise-cancelling over-ear headphones with deep bass.", quantity: 0 },
  { id: 3, name: "Smartwatch", description: "Track your health and notifications with this sleek smartwatch.", quantity: 3 },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState({}); 

  
  const handleAddToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product.quantity === 0) return;

    setProducts(products.map(p => 
      p.id === productId ? { ...p, quantity: p.quantity - 1 } : p
    ));
    setCart(prev => ({
      ...prev,
      [productId]: prev[productId] ? prev[productId] + 1 : 1
    }));
  };

  const handleIncrement = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product.quantity === 0) return;

    setProducts(products.map(p => 
      p.id === productId ? { ...p, quantity: p.quantity - 1 } : p
    ));
    setCart(prev => ({ ...prev, [productId]: prev[productId] + 1 }));
  };

  const handleDecrement = (productId) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, quantity: p.quantity + 1 } : p
    ));
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[productId] === 1) delete newCart[productId];
      else newCart[productId] -= 1;
      return newCart;
    });
  };

  const handleLogout = () => {
    setUser(null);
    setCart({});
    setShowLogin(false);
    setShowRegister(false);
  };

  return (
    <div>
      <Header
        user={user}
        onHomeClick={() => {
          setShowLogin(true);
          setShowRegister(false);
        }}
        onLoginClick={() => {
          setShowLogin(true);
          setShowRegister(false);
        }}
        onLogoutClick={handleLogout}
        cartCount={Object.values(cart).reduce((a, b) => a + b, 0)}
      />

      
      {!user && showLogin && (
        <Login
          onLogin={(userData) => {
            setUser(userData);
            setShowLogin(false);
          }}
          onShowRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {!user && showRegister && (
        <Register
          onRegister={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}

  
      {user && (
        <Cards
          user={user}
          products={products}
          cart={cart}
          handleAddToCart={handleAddToCart}
          handleIncrement={handleIncrement}
          handleDecrement={handleDecrement}
        />
      )}
    </div>
  );
}
