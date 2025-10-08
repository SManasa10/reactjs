import React from "react";

export default function Cards({ user, products, cart, handleAddToCart, handleIncrement, handleDecrement }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center text-black">
        Welcome, {user.username}!
      </h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition-all border border-gray-100"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-3">{p.description}</p>

            <p
              className={`text-sm font-semibold mb-4 ${
                p.quantity > 0 ? "text-green-600" : "text-red-500"
              }`}
            >
              {p.quantity > 0 ? `In Stock: ${p.quantity}` : "Not Available"}
            </p>

            <div className="flex space-x-3">
              {cart[p.id] ? (
                <>
                  <button
                    onClick={() => handleDecrement(p.id)}
                    className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    -
                  </button>
                  <span className="px-3 py-2 bg-gray-200 rounded-md">{cart[p.id]}</span>
                  <button
                    onClick={() => handleIncrement(p.id)}
                    className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
                    disabled={p.quantity === 0}
                  >
                    +
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleAddToCart(p.id)}
                  className="flex-1 px-3 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
                  disabled={p.quantity === 0}
                >
                  Add to Cart
                </button>
              )}

              {p.quantity > 0 ? (
                <button className="flex-1 px-3 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700 transition">
                  Buy Now
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 px-3 py-2 rounded-md text-white bg-gray-400 cursor-not-allowed"
                >
                  Buy Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
