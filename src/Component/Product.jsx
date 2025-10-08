import React from "react"


function Product() {
  return(
    <nav className="bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        <h1 className="text-xl font-bold">MyWebsite</h1>
        <ul className="flex space-x-6">
          <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-300">About</a></li>
          <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
          <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
        </ul>
        <button className="bg-yellow-400 text-blue-800 px-3 py-1 rounded hover:bg-yellow-300">
          Login
        </button>
      </div>
    </nav>
  );
}
export default Product
