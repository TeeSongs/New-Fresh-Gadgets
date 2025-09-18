import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cartCount } = useContext(CartContext); // ✅ dynamically shows cart count
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md animate-slideDown w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/Images/freenet.svg"
              alt="Logo"
              className="h-10 w-auto text-blue-700"
            />
            <span className="text-2xl font-bold text-blue-700">FreshTech</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-blue-700 transition">Home</Link>
            <Link to="/products" className="hover:text-blue-900 transition">Products</Link>
            <Link to="/cart" className="hover:text-blue-900 transition">
              Cart ({cartCount})
            </Link>
            <Link to="/contact" className="hover:text-blue-900 transition">Contact</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md animate-slideDown">
          <nav className="flex flex-col gap-4 px-4 py-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-blue-900 transition"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-blue-900 transition"
            >
              Products
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-blue-900 transition"
            >
              Cart ({cartCount})
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-blue-900 transition"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
