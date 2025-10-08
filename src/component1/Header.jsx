import React, { useState } from "react";

export default function Header({ user, cartCount = 0, cart = {}, onHomeClick, onLoginClick, onLogoutClick }) {
  const [showCartDropdown, setShowCartDropdown] = useState(false);

  // Toggle cart dropdown
  const toggleCartDropdown = () => {
    setShowCartDropdown(!showCartDropdown);
  };

  return (
    <header className="bg-blue-500">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center relative">
        {/* Logo */}
        <div
          onClick={onHomeClick}
          className="text-2xl font-bold text-black cursor-pointer select-none"
        >
          My Shop
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <button
            onClick={onHomeClick}
            className="text-black hover:text-blue-600 focus:outline-none"
          >
            Home
          </button>
          <a href="#" className="text-black hover:text-blue-600">About</a>
          <a href="#" className="text-black hover:text-blue-600">Contact</a>
        </div>

        {/* User & Cart Section */}
        <div className="flex items-center space-x-4 relative">
          <span className="text-black-600">
            Hello, <b>{user ? user.username : "Guest"}</b>
          </span>

          {/* Cart */}
          <div className="relative">
            <div
              onClick={toggleCartDropdown}
              className="bg-white px-3 py-1 rounded flex items-center cursor-pointer select-none"
            >
              Cart: <span className="ml-1 font-bold">{cartCount}</span>
            </div>

            {/* Dropdown */}
            {showCartDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white border rounded shadow-lg z-50 p-3">
                <h4 className="font-bold mb-2">Cart Items</h4>
                {cartCount === 0 ? (
                  <p className="text-gray-500">Your cart is empty</p>
                ) : (
                  <ul>
                    {Object.entries(cart).map(([productId, qty]) => (
                      <li key={productId} className="flex justify-between border-b py-1">
                        <span>Product {productId}</span>
                        <span>{qty}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Login / Logout */}
          {user ? (
            <button
              onClick={onLogoutClick}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-blue-700 transition-all"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-blue-700 transition-all"
            >
              Login
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
